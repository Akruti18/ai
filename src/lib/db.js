import { supabase } from './supabase'

// ═══════════════════════════════════════════════════════════
// Key-value wrappers around quiz_state table
// All calls are try/catch wrapped; a missing key returns null.
// ═══════════════════════════════════════════════════════════

export async function dbGet(key) {
  if (!supabase) return null
  try {
    const { data, error } = await supabase
      .from('quiz_state')
      .select('value')
      .eq('key', key)
      .maybeSingle()
    if (error) { console.warn('dbGet error:', key, error.message); return null }
    return data ? data.value : null
  } catch (e) {
    console.warn('dbGet exception:', key, e)
    return null
  }
}

export async function dbSet(key, value) {
  if (!supabase) return false
  try {
    const { error } = await supabase
      .from('quiz_state')
      .upsert(
        { key, value, updated_at: new Date().toISOString() },
        { onConflict: 'key' }
      )
    if (error) { console.warn('dbSet error:', key, error.message); return false }
    return true
  } catch (e) {
    console.warn('dbSet exception:', key, e)
    return false
  }
}

export async function dbDelete(key) {
  if (!supabase) return
  try {
    await supabase.from('quiz_state').delete().eq('key', key)
  } catch (e) {
    console.warn('dbDelete exception:', key, e)
  }
}

// ═══════════════════════════════════════════════════════════
// ATOMIC VOTE OPERATIONS (quiz_votes table)
// Each student gets their own row — no read-modify-write.
// ═══════════════════════════════════════════════════════════

/**
 * Cast a vote — single atomic upsert, no read needed.
 * If the student already voted on this question, it's a no-op
 * (onConflict ignores the duplicate).
 */
export async function castVote(questionIndex, studentId, optionIndex) {
  if (!supabase) return false
  try {
    const { error } = await supabase
      .from('quiz_votes')
      .upsert(
        {
          question_index: questionIndex,
          student_id: studentId,
          vote: optionIndex,
          created_at: new Date().toISOString()
        },
        { onConflict: 'question_index,student_id', ignoreDuplicates: true }
      )
    if (error) { console.warn('castVote error:', error.message); return false }
    return true
  } catch (e) {
    console.warn('castVote exception:', e)
    return false
  }
}

/**
 * Get tallied vote counts via server-side RPC.
 * Returns an array like [countForOpt0, countForOpt1, ...] with `optionCount` slots.
 */
export async function getVoteTallies(questionIndex, optionCount) {
  if (!supabase) return new Array(optionCount).fill(0)
  try {
    const { data, error } = await supabase
      .rpc('get_vote_tallies', { q_index: questionIndex })
    if (error) {
      console.warn('getVoteTallies error:', error.message)
      return new Array(optionCount).fill(0)
    }
    const tallies = new Array(optionCount).fill(0)
    if (data) {
      for (const row of data) {
        if (row.vote >= 0 && row.vote < optionCount) {
          tallies[row.vote] = Number(row.count)
        }
      }
    }
    return tallies
  } catch (e) {
    console.warn('getVoteTallies exception:', e)
    return new Array(optionCount).fill(0)
  }
}

/**
 * Get this student's vote for a specific question.
 * Returns the vote index or null if not voted.
 */
export async function getMyVote(questionIndex, studentId) {
  if (!supabase) return null
  try {
    const { data, error } = await supabase
      .from('quiz_votes')
      .select('vote')
      .eq('question_index', questionIndex)
      .eq('student_id', studentId)
      .maybeSingle()
    if (error) { console.warn('getMyVote error:', error.message); return null }
    return data ? data.vote : null
  } catch (e) {
    console.warn('getMyVote exception:', e)
    return null
  }
}

/**
 * Clear all votes (full quiz reset). Uses server-side RPC.
 */
export async function clearAllVotes() {
  if (!supabase) return
  try {
    const { error } = await supabase.rpc('clear_all_votes')
    if (error) console.warn('clearAllVotes error:', error.message)
  } catch (e) {
    console.warn('clearAllVotes exception:', e)
  }
}

// ═══════════════════════════════════════════════════════════
// DEBOUNCE UTILITY
// Coalesces rapid-fire calls into one execution per `delay` ms.
// ═══════════════════════════════════════════════════════════

export function debounce(fn, delay) {
  let timer = null
  return (...args) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = null
      fn(...args)
    }, delay)
  }
}

// ═══════════════════════════════════════════════════════════
// REALTIME SUBSCRIPTIONS
// Two separate channels: one for session state, one for votes.
// ═══════════════════════════════════════════════════════════

/**
 * Subscribe to session changes only (quiz_state table).
 * Returns an unsubscribe function.
 */
export function subscribeToSession(onChange, onStatus) {
  if (!supabase) return () => {}

  const channel = supabase
    .channel('session-sync')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'quiz_state' },
      () => onChange()
    )
    .subscribe((status) => {
      if (onStatus) onStatus(status)
    })

  return () => {
    supabase.removeChannel(channel)
  }
}

/**
 * Subscribe to vote changes only (quiz_votes table).
 * Returns an unsubscribe function.
 */
export function subscribeToVotes(onChange, onStatus) {
  if (!supabase) return () => {}

  const channel = supabase
    .channel('votes-sync')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'quiz_votes' },
      () => onChange()
    )
    .subscribe((status) => {
      if (onStatus) onStatus(status)
    })

  return () => {
    supabase.removeChannel(channel)
  }
}

// Keep the old combined subscribe for backward compat (not used in v2)
export function subscribeToQuizState(onChange, onStatus) {
  if (!supabase) return () => {}

  const channel = supabase
    .channel('quiz-sync')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'quiz_state' },
      () => onChange()
    )
    .subscribe((status) => {
      if (onStatus) onStatus(status)
    })

  return () => {
    supabase.removeChannel(channel)
  }
}
