import { useState, useEffect } from 'react';
import { Member } from '../types/member';
import { getMembers, getMemberById, getFeaturedMembers, MemberFilters } from '../services/memberService';

/**
 * Hook to fetch all members with optional filters
 */
export function useMembers(filters?: MemberFilters) {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchMembers() {
      try {
        setLoading(true);
        setError(null);
        const data = await getMembers(filters);
        
        if (!cancelled) {
          setMembers(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch members');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchMembers();

    return () => {
      cancelled = true;
    };
  }, [JSON.stringify(filters)]);

  return { members, loading, error };
}

/**
 * Hook to fetch a single member by ID
 */
export function useMember(id: string | undefined) {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchMember() {
      try {
        setLoading(true);
        setError(null);
        const data = await getMemberById(id);
        
        if (!cancelled) {
          setMember(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch member');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchMember();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { member, loading, error };
}

/**
 * Hook to fetch featured members
 */
export function useFeaturedMembers(limit = 4) {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchFeaturedMembers() {
      try {
        setLoading(true);
        setError(null);
        const data = await getFeaturedMembers(limit);
        
        if (!cancelled) {
          setMembers(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch featured members');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchFeaturedMembers();

    return () => {
      cancelled = true;
    };
  }, [limit]);

  return { members, loading, error };
}
