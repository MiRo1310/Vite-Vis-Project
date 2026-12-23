<script setup lang="ts">
import { ref } from "vue";
import { Heart } from "@lucide/vue";
import { graphql } from "@/api/gql";
import apolloClient, { type ApolloOperationContext } from "@/apolloClient.ts";
import { useToast } from "@/components/ui/toast/use-toast";
import { Logger } from "@/lib/logger.ts";
import { getUserErrorMessage } from "@/lib/error.ts";
import { cn } from "@/lib/utils.ts";
import { recipeAccentClasses } from "@/constants/recipe.ts";

/**
 * Herz zum Merken eines Rezepts als Favorit. Die Antwort der Mutation aktualisiert den
 * Rezept-Eintrag im Apollo-Cache, dadurch springen Karte, Detailseite und Favoriten-Filter gleich mit um.
 */
const props = withDefaults(defineProps<{ recipeId: string; isFavorite: boolean; class?: string }>(), { class: undefined });

const toggleRecipeFavoriteMutation = graphql(`
  mutation toggleRecipeFavorite($recipeId: UUID!) {
    toggleRecipeFavorite(recipeId: $recipeId) {
      id
      isFavorite
    }
  }
`);

/** Fehler zeigt der Button selbst als Toast an */
const silentContext: ApolloOperationContext = { silentErrors: true };
const { toast } = useToast();
const saving = ref(false);

const toggle = async () => {
  if (saving.value) {
    return;
  }
  saving.value = true;
  try {
    await apolloClient.mutate({
      mutation: toggleRecipeFavoriteMutation,
      variables: { recipeId: props.recipeId },
      context: silentContext,
    });
  } catch (error) {
    Logger.error("Favorit umschalten fehlgeschlagen", error);
    toast({
      title: "Favorit konnte nicht gespeichert werden",
      description: getUserErrorMessage(error, "Bitte versuch es später noch einmal."),
      variant: "destructive",
    });
  } finally {
    saving.value = false;
  }
};
</script>

<template>
  <button
    type="button"
    :aria-pressed="isFavorite"
    :aria-busy="saving"
    :disabled="saving"
    :aria-label="isFavorite ? 'Aus den Favoriten entfernen' : 'Als Favorit merken'"
    :title="isFavorite ? 'Aus den Favoriten entfernen' : 'Als Favorit merken'"
    :class="
      cn(
        'rounded-full flex items-center justify-center transition-all active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        isFavorite ? recipeAccentClasses.tomato.text : 'text-muted-foreground hover:text-recipe-tomato-fg',
        props.class,
      )
    "
    v-e2e="'recipe-favorite'"
    @click.stop.prevent="toggle"
  >
    <Heart class="h-4 w-4" :class="isFavorite ? 'fill-current' : ''" />
  </button>
</template>
