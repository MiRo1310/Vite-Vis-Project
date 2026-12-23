<script setup lang="ts">
import { computed, ref } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { refDebounced } from "@vueuse/core";
import { BookOpen, ChevronDown, LoaderCircle, Plus, SearchX, X } from "@lucide/vue";
import { graphql } from "@/api/gql";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/shared/recipe/EmptyState.vue";
import RecipePageHeader from "@/components/shared/recipe/RecipePageHeader.vue";
import RecipeCard from "@/components/section/recipe/RecipeCard.vue";
import RecipeListFilters from "@/components/section/recipe/RecipeListFilters.vue";
import { useRecipeStore } from "@/store/recipeStore.ts";
import { useRecipeCategories } from "@/composables/querys/recipeCategories.ts";
import { buildRecipeWhere, filterRecipes, getCategoryColor, groupRecipesByCategory, pickRecentRecipes } from "@/lib/recipe.ts";
import { MAX_MOST_COOKED_RECIPES, MAX_RECENT_RECIPES, RECIPE_PAGE_SIZE, RECIPE_UNCATEGORIZED, recipeAccentClasses } from "@/constants/recipe.ts";
import { routes } from "@/router/routes.ts";

const recipeStore = useRecipeStore();

// --- Filter ---
const search = ref("");
const selectedCategories = ref<Array<string | null>>([]);
const maxTimeMin = ref<number | null>(null);
const maxKcal = ref<number | null>(null);
const favoritesOnly = ref(false);

// Suche erst nach einer kurzen Tipp-Pause ans Backend schicken
const debouncedSearch = refDebounced(search, 300);

const isFiltered = computed(
  () => !!search.value.trim() || selectedCategories.value.length > 0 || !!maxTimeMin.value || !!maxKcal.value || favoritesOnly.value,
);

// Suche, Kategorie, Zeit und Favoriten filtert das Backend; kcal pro Portion kennt es nicht, die bleiben im Client
const recipeVariables = computed(() => ({
  first: RECIPE_PAGE_SIZE,
  where: buildRecipeWhere({
    search: debouncedSearch.value,
    categoryIds: selectedCategories.value,
    maxTimeMin: maxTimeMin.value,
    favoritesOnly: favoritesOnly.value,
  }),
}));

const { result, loading, fetchMore } = useQuery(
  graphql(`
    query recipes($first: Int!, $after: String, $where: RecipeFilterInput) {
      recipes(first: $first, after: $after, where: $where, order: [{ name: ASC }]) {
        nodes {
          id
          name
          createdAt
          portions
          totalTimeMin
          preparationTimeMin
          totalKcal
          isFavorite
          recipeCategory {
            name
            id
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `),
  recipeVariables,
  { fetchPolicy: "cache-and-network" },
);

// „Oft gekocht“: sortiert und begrenzt das Backend, unabhängig von der paginierten Gesamtliste
const { result: mostCookedResult } = useQuery(
  graphql(`
    query mostCookedRecipes($first: Int!) {
      recipes(first: $first, where: { cookedCount: { gt: 0 } }, order: [{ cookedCount: DESC }, { lastCookedAt: DESC }]) {
        nodes {
          id
          name
          portions
          totalTimeMin
          preparationTimeMin
          totalKcal
          recipeCategory {
            name
            id
          }
        }
      }
    }
  `),
  { first: MAX_MOST_COOKED_RECIPES },
  { fetchPolicy: "cache-and-network" },
);

// „Zuletzt geöffnet“ gezielt per ID laden – die stehen nicht unbedingt auf der ersten Seite der Liste
const recentIds = computed(() => recipeStore.getLastRecipes.map((recipe) => recipe.id));
const { result: recentResult } = useQuery(
  graphql(`
    query recentRecipes($first: Int!, $ids: [UUID!]!) {
      recipes(first: $first, where: { id: { in: $ids } }) {
        nodes {
          id
          name
          portions
          totalTimeMin
          preparationTimeMin
          totalKcal
          recipeCategory {
            name
            id
          }
        }
      }
    }
  `),
  () => ({ first: MAX_RECENT_RECIPES, ids: recentIds.value }),
  () => ({ fetchPolicy: "cache-and-network", enabled: recentIds.value.length > 0 }),
);

const { result: categoriesResult } = useRecipeCategories();

const loadedRecipes = computed(() => result.value?.recipes?.nodes ?? []);
const hasNextPage = computed(() => !!result.value?.recipes?.pageInfo.hasNextPage);
const mostCookedRecipes = computed(() => mostCookedResult.value?.recipes?.nodes ?? []);
const recentRecipes = computed(() => pickRecentRecipes(recipeStore.getLastRecipes, recentResult.value?.recipes?.nodes ?? []));

const categories = computed(() => [
  ...(categoriesResult.value?.recipeCategories ?? []).map((category) => ({ id: category.id, name: category.name })),
  { id: null, name: RECIPE_UNCATEGORIZED },
]);

const visibleRecipes = computed(() => filterRecipes(loadedRecipes.value, { maxKcal: maxKcal.value }));
const filteredGroups = computed(() => groupRecipesByCategory(visibleRecipes.value));

// Filterleiste auch dann zeigen, wenn ein Filter gerade nichts findet
const showFilters = computed(() => isFiltered.value || loadedRecipes.value.length > 0);

const loadingMore = ref(false);
const loadMore = async () => {
  const after = result.value?.recipes?.pageInfo.endCursor;
  if (!after || loadingMore.value) {
    return;
  }
  loadingMore.value = true;
  try {
    // Die Typ-Policy in apolloClient.ts hängt die Seite an die geladenen Rezepte an
    await fetchMore({ variables: { after } });
  } finally {
    loadingMore.value = false;
  }
};

const resetFilter = () => {
  search.value = "";
  selectedCategories.value = [];
  maxTimeMin.value = null;
  maxKcal.value = null;
  favoritesOnly.value = false;
};

// Beim Öffnen eines anderen Rezepts den Editor-Entwurf verwerfen (wie bisher)
const onOpen = () => {
  recipeStore.resetRecipeInProgress();
};

const groupAccent = (key: string) => {
  if (key === RECIPE_UNCATEGORIZED) {
    return recipeAccentClasses.primary;
  }
  return recipeAccentClasses[getCategoryColor(key)];
};

/** Anzahl der geladenen Rezepte; „+“, solange es weitere Seiten gibt */
const subtitle = computed(() => {
  if (!loadedRecipes.value.length) {
    return undefined;
  }
  const count = `${visibleRecipes.value.length}${hasNextPage.value ? "+" : ""}`;
  if (isFiltered.value) {
    return `${count} Treffer`;
  }
  return `${count} Rezepte`;
});
</script>

<template>
  <div class="h-full overflow-y-auto pb-6">
    <div class="flex flex-col gap-4 max-w-7xl mx-auto">
      <RecipePageHeader title="Rezepte" :subtitle :icon="BookOpen">
        <template #actions>
          <Button as-child class="h-10 rounded-full px-4" :class="recipeAccentClasses.basil.solid">
            <RouterLink :to="{ name: routes.newRecipe.name }"><Plus class="h-4 w-4" /> Neues Rezept</RouterLink>
          </Button>
        </template>
      </RecipePageHeader>

      <RecipeListFilters
        v-if="showFilters"
        v-model:search="search"
        v-model:categories="selectedCategories"
        v-model:max-time-min="maxTimeMin"
        v-model:max-kcal="maxKcal"
        v-model:favorites-only="favoritesOnly"
        :category-options="categories"
      />

      <!-- Zuletzt geöffnet -->
      <section v-if="recentRecipes.length && !isFiltered">
        <p class="text-sm font-semibold mb-2">Zuletzt geöffnet</p>
        <div class="flex gap-3 overflow-x-auto pb-2 -mx-3 px-3 md:mx-0 md:px-0 snap-x">
          <div v-for="recipe in recentRecipes" :key="recipe.id" class="w-40 sm:w-48 shrink-0 snap-start">
            <RecipeCard :recipe compact @open="onOpen" />
          </div>
        </div>
      </section>

      <!-- Oft gekocht -->
      <section v-if="mostCookedRecipes.length && !isFiltered" v-e2e="'recipes-most-cooked'">
        <p class="text-sm font-semibold mb-2">Oft gekocht</p>
        <div class="flex gap-3 overflow-x-auto pb-2 -mx-3 px-3 md:mx-0 md:px-0 snap-x">
          <div v-for="recipe in mostCookedRecipes" :key="recipe.id" class="w-40 sm:w-48 shrink-0 snap-start">
            <RecipeCard :recipe compact @open="onOpen" />
          </div>
        </div>
      </section>

      <!-- Nach Kategorie -->
      <section v-for="group in filteredGroups" :key="group.key" v-e2e="'recipes-group'">
        <div class="flex items-center gap-2 mb-2">
          <span :class="['h-2.5 w-2.5 rounded-full', groupAccent(group.key).solid]" />
          <p :class="['text-sm font-semibold', groupAccent(group.key).text]">{{ group.key }}</p>
          <span class="text-xs text-muted-foreground">{{ group.value.length }}</span>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3">
          <RecipeCard v-for="recipe in group.value" :key="recipe.id" :recipe @open="onOpen" />
        </div>
      </section>

      <!-- Weitere Seiten: auch zeigen, wenn der kcal-Filter auf dieser Seite nichts übrig lässt -->
      <div v-if="hasNextPage" class="flex justify-center">
        <Button variant="outline" class="h-11 rounded-full px-5" :disabled="loadingMore" v-e2e="'recipes-load-more'" @click="loadMore">
          <LoaderCircle v-if="loadingMore" class="h-4 w-4 animate-spin" />
          <ChevronDown v-else class="h-4 w-4" />
          Mehr laden
        </Button>
      </div>

      <EmptyState
        v-if="!loading && !visibleRecipes.length && !hasNextPage"
        :icon="isFiltered ? SearchX : BookOpen"
        :title="isFiltered ? 'Nichts gefunden' : 'Noch keine Rezepte'"
        :description="
          isFiltered
            ? 'Probier einen anderen Suchbegriff oder lockere die Filter.'
            : 'Schreib dein erstes Lieblingsrezept auf – Zutaten, Schritte, fertig.'
        "
      >
        <Button v-if="isFiltered" variant="outline" class="rounded-full" @click="resetFilter"
          ><X class="h-4 w-4" /> Filter zurücksetzen</Button
        >
        <Button v-else as-child class="rounded-full" :class="recipeAccentClasses.basil.solid">
          <RouterLink :to="{ name: routes.newRecipe.name }"><Plus class="h-4 w-4" /> Rezept anlegen</RouterLink>
        </Button>
      </EmptyState>
    </div>
  </div>
</template>
