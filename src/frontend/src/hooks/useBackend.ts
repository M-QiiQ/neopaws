import { createActor } from "@/backend";
import type {
  CustomizeRequest,
  GameId,
  GamePublic,
  GameResult,
  ItemId,
  ItemPublic,
  PetColor,
  PetPublic,
  PetSpecies,
  ProfilePublic,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createActor);
}

export function useProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ProfilePublic | null>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetOrCreateProfile(displayName: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ProfilePublic>({
    queryKey: ["profile", "getOrCreate", displayName],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getOrCreateProfile(displayName);
    },
    enabled: !!actor && !isFetching && !!displayName,
  });
}

export function useActivePet() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<PetPublic | null>({
    queryKey: ["activePet"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getActivePet();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useInventory() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ItemPublic[]>({
    queryKey: ["inventory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getInventory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGameStats() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<GamePublic[]>({
    queryKey: ["gameStats"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listGameStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdoptPet() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { name: string; species: PetSpecies; color: PetColor }
  >({
    mutationFn: async ({ name, species, color }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adoptPet(name, species, color);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activePet"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

export function useCustomizePet() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, CustomizeRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.customizePet(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activePet"] });
    },
  });
}

export function useUseItem() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, ItemId>({
    mutationFn: async (itemId) => {
      if (!actor) throw new Error("Actor not ready");
      // biome-ignore lint/correctness/useHookAtTopLevel: actor.useItem is a method call, not a React hook
      return actor.useItem(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      queryClient.invalidateQueries({ queryKey: ["activePet"] });
    },
  });
}

export function useCompleteGame() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<GameResult, Error, { gameId: GameId; score: bigint }>({
    mutationFn: async ({ gameId, score }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.completeGame(gameId, score);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gameStats"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
