import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { TEAMS, POLL_QUESTIONS } from "@/lib/teams";

function getVoterId() {
  let id = localStorage.getItem("holy_gossip_voter_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("holy_gossip_voter_id", id);
  }
  return id;
}

export interface StatsData {
  pollVotes: Record<string, Record<string, number>>; // question -> team -> count
  cryVotes: Record<string, number>; // team -> count
  intoNet: Record<string, number>; // team -> count
  setterDumps: Record<string, number>; // team -> count
  heroes: { id: string; name: string; team: string; reason: string; created_at: string }[];
}

export function useStats() {
  const [data, setData] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [votedPolls, setVotedPolls] = useState<Record<string, string>>({}); // question -> team voted for
  const [cryVoted, setCryVoted] = useState(false);
  const voterId = getVoterId();

  const fetchAll = useCallback(async () => {
    const [pollRes, cryRes, countersRes, heroesRes] = await Promise.all([
      supabase.from("poll_votes").select("poll_question, team_name, voter_id"),
      supabase.from("crybaby_votes").select("team_name, voter_id"),
      supabase.from("team_counters").select("team_name, category, count"),
      supabase.from("heroes").select("*").order("created_at", { ascending: false }),
    ]);

    // Poll votes
    const pollVotes: Record<string, Record<string, number>> = {};
    const myPollVotes: Record<string, string> = {};
    for (const q of POLL_QUESTIONS) {
      pollVotes[q] = Object.fromEntries(TEAMS.map((t) => [t, 0]));
    }
    for (const row of pollRes.data || []) {
      if (pollVotes[row.poll_question]) {
        pollVotes[row.poll_question][row.team_name] = (pollVotes[row.poll_question][row.team_name] || 0) + 1;
      }
      if (row.voter_id === voterId) {
        myPollVotes[row.poll_question] = row.team_name;
      }
    }
    setVotedPolls(myPollVotes);

    // Cry votes
    const cryVotesMap: Record<string, number> = Object.fromEntries(TEAMS.map((t) => [t, 0]));
    let hasCryVoted = false;
    for (const row of cryRes.data || []) {
      cryVotesMap[row.team_name] = (cryVotesMap[row.team_name] || 0) + 1;
      if (row.voter_id === voterId) hasCryVoted = true;
    }
    setCryVoted(hasCryVoted);

    // Counters
    const intoNet: Record<string, number> = Object.fromEntries(TEAMS.map((t) => [t, 0]));
    const setterDumps: Record<string, number> = Object.fromEntries(TEAMS.map((t) => [t, 0]));
    for (const row of countersRes.data || []) {
      if (row.category === "into_net") intoNet[row.team_name] = row.count;
      if (row.category === "setter_dump") setterDumps[row.team_name] = row.count;
    }

    setData({
      pollVotes,
      cryVotes: cryVotesMap,
      intoNet,
      setterDumps,
      heroes: (heroesRes.data || []) as StatsData["heroes"],
    });
    setLoading(false);
  }, [voterId]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const votePoll = async (question: string, team: string) => {
    if (votedPolls[question]) return;
    await supabase.from("poll_votes").insert({ poll_question: question, team_name: team, voter_id: voterId });
    setVotedPolls((p) => ({ ...p, [question]: team }));
    fetchAll();
  };

  const voteCrybaby = async (team: string) => {
    if (cryVoted) return;
    await supabase.from("crybaby_votes").insert({ team_name: team, voter_id: voterId });
    setCryVoted(true);
    fetchAll();
  };

  const adjustCounter = async (team: string, category: "into_net" | "setter_dump", delta: number) => {
    await supabase.rpc("adjust_team_counter", { p_team_name: team, p_category: category, p_delta: delta });
    fetchAll();
  };

  const addHero = async (name: string, team: string, reason: string) => {
    await supabase.from("heroes").insert({ name, team: team || "Ukjent", reason });
    fetchAll();
  };

  return { data, loading, votedPolls, cryVoted, votePoll, voteCrybaby, adjustCounter, addHero };
}
