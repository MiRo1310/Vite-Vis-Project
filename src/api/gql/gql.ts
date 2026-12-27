/* eslint-disable */
import * as types from './graphql.ts';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n    mutation AddAddress($name: String!, $street: String!, $city: String!) {\n      createAddress(dto: { name: $name, street: $street, city: $city }) {\n        name\n        street\n        city\n      }\n    }\n  ": typeof types.AddAddressDocument,
    "\n    mutation AddDescription($text: String!) {\n      createDescription(text: $text) {\n        text\n      }\n    }\n  ": typeof types.AddDescriptionDocument,
    "\n    mutation AddTravelCost($price: Decimal, $description: String, $date: LocalDate, $addressId: UUID) {\n      createTravelCost(dto: { price: $price, description: $description, date: $date, addressId: $addressId }) {\n        id\n      }\n    }\n  ": typeof types.AddTravelCostDocument,
    "\n    mutation RemoveAddress($id: UUID!) {\n      removeAddress(id: $id)\n    }\n  ": typeof types.RemoveAddressDocument,
    "\n    mutation UpdateAddress($id: UUID!, $name: String!, $street: String!, $city: String!) {\n      updateAddress(dto: { name: $name, street: $street, city: $city, id: $id }) {\n        name\n        street\n        city\n        id\n      }\n    }\n  ": typeof types.UpdateAddressDocument,
    "\n    query AddressListing {\n      addresses {\n        id\n        name\n      }\n    }\n  ": typeof types.AddressListingDocument,
    "\n    mutation RemoveDescription($id: UUID!) {\n      removeDescription(id: $id)\n    }\n  ": typeof types.RemoveDescriptionDocument,
    "\n    mutation UpdateDescription($text: String!, $id: UUID!) {\n      updateDescription(text: $text, id: $id) {\n        text\n      }\n    }\n  ": typeof types.UpdateDescriptionDocument,
    "\n    query DescriptionsListing {\n      description {\n        id\n        text\n      }\n    }\n  ": typeof types.DescriptionsListingDocument,
    "\n    mutation UpdateTravelCostCheckboxes($id: UUID!, $isValidated: Boolean, $hasInvoice: Boolean) {\n      updateTravelCost(dto: { id: $id, isValidated: $isValidated, hasInvoice: $hasInvoice }) {\n        id\n        isValidated\n        hasInvoice\n      }\n    }\n  ": typeof types.UpdateTravelCostCheckboxesDocument,
    "\n    mutation RemoveTravelCost($id: UUID!) {\n      removeTravelCost(id: $id)\n    }\n  ": typeof types.RemoveTravelCostDocument,
    "\n    mutation UpdateTravelCost($id: UUID!, $price: Decimal, $addressId: UUID!, $date: LocalDate, $description: String) {\n      updateTravelCost(dto: { price: $price, addressId: $addressId, date: $date, description: $description, id: $id }) {\n        id\n      }\n    }\n  ": typeof types.UpdateTravelCostDocument,
    "\n  query localProductsByCode($code: String!) {\n    foodFactsProductByCode(code: $code) {\n      code\n      additionalData {\n        key\n        value\n      }\n      openFoodFactProduct {\n        brands\n        displayName\n        quantity\n        imageFrontSmallUrl\n        additionalProductData {\n          value\n          key\n        }\n        nutriments {\n          carbohydrates100g\n          sugars100g\n          energy100g\n          fat100g\n          energyKcal100g\n          proteins100g\n          salt100g\n        }\n      }\n    }\n  }\n": typeof types.LocalProductsByCodeDocument,
    "\n  query foodFactsProductsBySearch($search: String!) {\n    foodFactsProductsBySearch(search: $search) {\n      additionalData {\n        value\n        key\n      }\n      products {\n        additionalProductData {\n          value\n          key\n        }\n        brands\n        categoriesTags\n        genericNameDe\n        manufacturingPlacesTags\n      }\n      count\n      page\n      pageCount\n      pageSize\n    }\n  }\n": typeof types.FoodFactsProductsBySearchDocument,
    "\n  query productUsageInRecipes($productId: UUID!) {\n    # Filter im Backend: die Liste ist paginiert (Standard 10), ungefiltert würden Rezepte fehlen\n    recipes(first: 50, where: { recipeProducts: { some: { productId: { eq: $productId } } } }) {\n      nodes {\n        id\n        name\n        recipeProducts {\n          productId\n        }\n      }\n    }\n  }\n": typeof types.ProductUsageInRecipesDocument,
    "\n  mutation removeProduct($id: UUID!) {\n    removeProduct(id: $id)\n  }\n": typeof types.RemoveProductDocument,
    "\n    mutation removeCategory($id: UUID!) {\n      removeProductCategory(id: $id)\n    }\n  ": typeof types.RemoveCategoryDocument,
    "\n  query getProductById($id: UUID!) {\n    product(id: $id) {\n      id\n      carbs\n      category\n      fat\n      kcal\n      name\n      protein\n      salt\n      sugar\n      ean\n      productUnits {\n        modifiedAt\n        createdAt\n        id\n        productId\n        amount\n        unitId\n        unit {\n          name\n        }\n        isDefault\n      }\n    }\n  }\n": typeof types.GetProductByIdDocument,
    "\n    mutation addProduct($dto: ProductCreateDtoInput!) {\n      createProduct(dto: $dto) {\n        name\n        id\n      }\n    }\n  ": typeof types.AddProductDocument,
    "\n    mutation updateProduct($dto: ProductUpdateDtoInput!) {\n      updateProduct(dto: $dto) {\n        name\n        id\n      }\n    }\n  ": typeof types.UpdateProductDocument,
    "\n    mutation removeProductUnit($id: UUID!) {\n      removeProductUnit(id: $id)\n    }\n  ": typeof types.RemoveProductUnitDocument,
    "\n    mutation renameCategory($name: String!, $id: UUID!) {\n      updateProductCategory(dto: { id: $id, name: $name }) {\n        name\n        id\n      }\n    }\n  ": typeof types.RenameCategoryDocument,
    "\n  mutation toggleRecipeFavorite($recipeId: UUID!) {\n    toggleRecipeFavorite(recipeId: $recipeId) {\n      id\n      isFavorite\n    }\n  }\n": typeof types.ToggleRecipeFavoriteDocument,
    "\n    mutation removeRecipe($id: UUID!) {\n      removeRecipe(id: $id)\n    }\n  ": typeof types.RemoveRecipeDocument,
    "\n      query ProductCategories {\n        productCategories(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    ": typeof types.ProductCategoriesDocument,
    "\n      query recipeCategories {\n        recipeCategories(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    ": typeof types.RecipeCategoriesDocument,
    "\n  query getRecipeDetails($id: UUID!) {\n    recipe(id: $id) {\n      id\n      name\n      portions\n      totalKcal\n      preparationTimeMin\n      totalTimeMin\n      cookedCount\n      lastCookedAt\n      isFavorite\n      recipeCategory {\n        id\n        name\n      }\n      recipeProducts {\n        amount\n        description\n        groupPosition\n        unit\n        kcal\n        activeUnitId\n        productId\n        product {\n          name\n          category\n          carbs\n          fat\n          kcal\n          protein\n          salt\n          sugar\n        }\n      }\n      recipeDescriptions {\n        position\n        text\n        header\n      }\n      recipeHeaderProducts {\n        position\n        text\n      }\n    }\n  }\n": typeof types.GetRecipeDetailsDocument,
    "\n      query Units {\n        units(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    ": typeof types.UnitsDocument,
    "\n  query getRecipeById($id: UUID!) {\n    recipe(id: $id) {\n      id\n      name\n      portions\n      recipeCategoryId\n      preparationTimeMin\n      totalTimeMin\n      recipeProducts {\n        id\n        productId\n        amount\n        activeUnitId\n        description\n        groupPosition\n        sortOrder\n      }\n      recipeDescriptions {\n        id\n        position\n        header\n        text\n      }\n      recipeHeaderProducts {\n        id\n        position\n        text\n      }\n    }\n  }\n": typeof types.GetRecipeByIdDocument,
    "\n  mutation addRecipe($dto: RecipeCreateDtoInput!) {\n    createRecipe(dto: $dto) {\n      id\n    }\n  }\n": typeof types.AddRecipeDocument,
    "\n  mutation updateRecipe($dto: RecipeUpdateDtoInput!) {\n    updateRecipe(dto: $dto) {\n      id\n    }\n  }\n": typeof types.UpdateRecipeDocument,
    "\n  query recipeEditorProducts {\n    products {\n      id\n      name\n      productCategory {\n        name\n      }\n      productUnits {\n        id\n        unit {\n          name\n        }\n        isDefault\n      }\n    }\n  }\n": typeof types.RecipeEditorProductsDocument,
    "\n    mutation CreateUnit($name: String!) {\n      createUnit(dto: { name: $name }) {\n        name\n      }\n    }\n  ": typeof types.CreateUnitDocument,
    "\n    mutation UpdateUnit($id: UUID!, $name: String!) {\n      updateUnit(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  ": typeof types.UpdateUnitDocument,
    "\n    mutation DeleteUnit($id: UUID!) {\n      deleteUnit(id: $id)\n    }\n  ": typeof types.DeleteUnitDocument,
    "\n    mutation addRecipeCategory($name: String!) {\n      createRecipeCategory(dto: { name: $name }) {\n        id\n        name\n      }\n    }\n  ": typeof types.AddRecipeCategoryDocument,
    "\n    mutation UpdateRecipeCategory($id: UUID!, $name: String!) {\n      updateRecipeCategory(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  ": typeof types.UpdateRecipeCategoryDocument,
    "\n    mutation RemoveRecipeCategory($id: UUID!) {\n      removeRecipeCategory(id: $id)\n    }\n  ": typeof types.RemoveRecipeCategoryDocument,
    "\n    mutation addCategory($name: String!) {\n      createProductCategory(dto: { name: $name }) {\n        id\n        name\n      }\n    }\n  ": typeof types.AddCategoryDocument,
    "\n    mutation UpdateProductCategory($id: UUID!, $name: String!) {\n      updateProductCategory(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  ": typeof types.UpdateProductCategoryDocument,
    "\n    mutation DeleteCategory($id: UUID!) {\n      removeProductCategory(id: $id)\n    }\n  ": typeof types.DeleteCategoryDocument,
    "\n      mutation CreateLog($dto: FrontendLogCreateDtoInput!) {\n        createFrontendLog(dto: $dto) {\n          id\n        }\n      }\n    ": typeof types.CreateLogDocument,
    "\n      mutation RemoveFrontendLogByID($id: UUID!) {\n        removeFrontendLog(id: $id)\n      }\n    ": typeof types.RemoveFrontendLogByIdDocument,
    "\n    query Addresses {\n      addresses(order: { name: ASC }) {\n        name\n        city\n        street\n        id\n      }\n    }\n  ": typeof types.AddressesDocument,
    "\n    query Descriptions {\n      description {\n        text\n        id\n      }\n    }\n  ": typeof types.DescriptionsDocument,
    "\n  query TravelCost($where: TravelCostFilterInput, $order: [TravelCostSortInput!]) {\n    travelCost(where: $where, order: $order) {\n      id\n      addressId\n      date\n      description\n      isValidated\n      hasInvoice\n      price\n      address {\n        name\n        street\n        city\n      }\n    }\n  }\n": typeof types.TravelCostDocument,
    "\n  mutation markRecipeCooked($recipeId: UUID!) {\n    markRecipeCooked(recipeId: $recipeId) {\n      id\n      cookedCount\n      lastCookedAt\n    }\n  }\n": typeof types.MarkRecipeCookedDocument,
    "\n    query GetProducts($where: KeyValuePairOfStringAndListOfProductFilterInput) {\n      productsGrouped(where: $where) {\n        key\n        value {\n          id\n          carbs\n          fat\n          kcal\n          name\n          protein\n          salt\n          sugar\n          unit {\n            name\n          }\n          ean\n          amount\n          productUnits {\n            id\n            amount\n            unit {\n              name\n            }\n          }\n        }\n      }\n    }\n  ": typeof types.GetProductsDocument,
    "\n    query recipes($first: Int!, $after: String, $where: RecipeFilterInput) {\n      recipes(first: $first, after: $after, where: $where, order: [{ name: ASC }]) {\n        nodes {\n          id\n          name\n          createdAt\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          isFavorite\n          recipeCategory {\n            name\n            id\n          }\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  ": typeof types.RecipesDocument,
    "\n    query mostCookedRecipes($first: Int!) {\n      recipes(first: $first, where: { cookedCount: { gt: 0 } }, order: [{ cookedCount: DESC }, { lastCookedAt: DESC }]) {\n        nodes {\n          id\n          name\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          recipeCategory {\n            name\n            id\n          }\n        }\n      }\n    }\n  ": typeof types.MostCookedRecipesDocument,
    "\n    query recentRecipes($first: Int!, $ids: [UUID!]!) {\n      recipes(first: $first, where: { id: { in: $ids } }) {\n        nodes {\n          id\n          name\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          recipeCategory {\n            name\n            id\n          }\n        }\n      }\n    }\n  ": typeof types.RecentRecipesDocument,
    "\n    query FrontendLogs {\n      frontendLogs(order: { createdAt: DESC }) {\n        appVersion\n        createdAt\n        description\n        deviceId\n        deviceName\n        level\n        route\n        title\n        ip\n      }\n    }\n  ": typeof types.FrontendLogsDocument,
};
const documents: Documents = {
    "\n    mutation AddAddress($name: String!, $street: String!, $city: String!) {\n      createAddress(dto: { name: $name, street: $street, city: $city }) {\n        name\n        street\n        city\n      }\n    }\n  ": types.AddAddressDocument,
    "\n    mutation AddDescription($text: String!) {\n      createDescription(text: $text) {\n        text\n      }\n    }\n  ": types.AddDescriptionDocument,
    "\n    mutation AddTravelCost($price: Decimal, $description: String, $date: LocalDate, $addressId: UUID) {\n      createTravelCost(dto: { price: $price, description: $description, date: $date, addressId: $addressId }) {\n        id\n      }\n    }\n  ": types.AddTravelCostDocument,
    "\n    mutation RemoveAddress($id: UUID!) {\n      removeAddress(id: $id)\n    }\n  ": types.RemoveAddressDocument,
    "\n    mutation UpdateAddress($id: UUID!, $name: String!, $street: String!, $city: String!) {\n      updateAddress(dto: { name: $name, street: $street, city: $city, id: $id }) {\n        name\n        street\n        city\n        id\n      }\n    }\n  ": types.UpdateAddressDocument,
    "\n    query AddressListing {\n      addresses {\n        id\n        name\n      }\n    }\n  ": types.AddressListingDocument,
    "\n    mutation RemoveDescription($id: UUID!) {\n      removeDescription(id: $id)\n    }\n  ": types.RemoveDescriptionDocument,
    "\n    mutation UpdateDescription($text: String!, $id: UUID!) {\n      updateDescription(text: $text, id: $id) {\n        text\n      }\n    }\n  ": types.UpdateDescriptionDocument,
    "\n    query DescriptionsListing {\n      description {\n        id\n        text\n      }\n    }\n  ": types.DescriptionsListingDocument,
    "\n    mutation UpdateTravelCostCheckboxes($id: UUID!, $isValidated: Boolean, $hasInvoice: Boolean) {\n      updateTravelCost(dto: { id: $id, isValidated: $isValidated, hasInvoice: $hasInvoice }) {\n        id\n        isValidated\n        hasInvoice\n      }\n    }\n  ": types.UpdateTravelCostCheckboxesDocument,
    "\n    mutation RemoveTravelCost($id: UUID!) {\n      removeTravelCost(id: $id)\n    }\n  ": types.RemoveTravelCostDocument,
    "\n    mutation UpdateTravelCost($id: UUID!, $price: Decimal, $addressId: UUID!, $date: LocalDate, $description: String) {\n      updateTravelCost(dto: { price: $price, addressId: $addressId, date: $date, description: $description, id: $id }) {\n        id\n      }\n    }\n  ": types.UpdateTravelCostDocument,
    "\n  query localProductsByCode($code: String!) {\n    foodFactsProductByCode(code: $code) {\n      code\n      additionalData {\n        key\n        value\n      }\n      openFoodFactProduct {\n        brands\n        displayName\n        quantity\n        imageFrontSmallUrl\n        additionalProductData {\n          value\n          key\n        }\n        nutriments {\n          carbohydrates100g\n          sugars100g\n          energy100g\n          fat100g\n          energyKcal100g\n          proteins100g\n          salt100g\n        }\n      }\n    }\n  }\n": types.LocalProductsByCodeDocument,
    "\n  query foodFactsProductsBySearch($search: String!) {\n    foodFactsProductsBySearch(search: $search) {\n      additionalData {\n        value\n        key\n      }\n      products {\n        additionalProductData {\n          value\n          key\n        }\n        brands\n        categoriesTags\n        genericNameDe\n        manufacturingPlacesTags\n      }\n      count\n      page\n      pageCount\n      pageSize\n    }\n  }\n": types.FoodFactsProductsBySearchDocument,
    "\n  query productUsageInRecipes($productId: UUID!) {\n    # Filter im Backend: die Liste ist paginiert (Standard 10), ungefiltert würden Rezepte fehlen\n    recipes(first: 50, where: { recipeProducts: { some: { productId: { eq: $productId } } } }) {\n      nodes {\n        id\n        name\n        recipeProducts {\n          productId\n        }\n      }\n    }\n  }\n": types.ProductUsageInRecipesDocument,
    "\n  mutation removeProduct($id: UUID!) {\n    removeProduct(id: $id)\n  }\n": types.RemoveProductDocument,
    "\n    mutation removeCategory($id: UUID!) {\n      removeProductCategory(id: $id)\n    }\n  ": types.RemoveCategoryDocument,
    "\n  query getProductById($id: UUID!) {\n    product(id: $id) {\n      id\n      carbs\n      category\n      fat\n      kcal\n      name\n      protein\n      salt\n      sugar\n      ean\n      productUnits {\n        modifiedAt\n        createdAt\n        id\n        productId\n        amount\n        unitId\n        unit {\n          name\n        }\n        isDefault\n      }\n    }\n  }\n": types.GetProductByIdDocument,
    "\n    mutation addProduct($dto: ProductCreateDtoInput!) {\n      createProduct(dto: $dto) {\n        name\n        id\n      }\n    }\n  ": types.AddProductDocument,
    "\n    mutation updateProduct($dto: ProductUpdateDtoInput!) {\n      updateProduct(dto: $dto) {\n        name\n        id\n      }\n    }\n  ": types.UpdateProductDocument,
    "\n    mutation removeProductUnit($id: UUID!) {\n      removeProductUnit(id: $id)\n    }\n  ": types.RemoveProductUnitDocument,
    "\n    mutation renameCategory($name: String!, $id: UUID!) {\n      updateProductCategory(dto: { id: $id, name: $name }) {\n        name\n        id\n      }\n    }\n  ": types.RenameCategoryDocument,
    "\n  mutation toggleRecipeFavorite($recipeId: UUID!) {\n    toggleRecipeFavorite(recipeId: $recipeId) {\n      id\n      isFavorite\n    }\n  }\n": types.ToggleRecipeFavoriteDocument,
    "\n    mutation removeRecipe($id: UUID!) {\n      removeRecipe(id: $id)\n    }\n  ": types.RemoveRecipeDocument,
    "\n      query ProductCategories {\n        productCategories(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    ": types.ProductCategoriesDocument,
    "\n      query recipeCategories {\n        recipeCategories(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    ": types.RecipeCategoriesDocument,
    "\n  query getRecipeDetails($id: UUID!) {\n    recipe(id: $id) {\n      id\n      name\n      portions\n      totalKcal\n      preparationTimeMin\n      totalTimeMin\n      cookedCount\n      lastCookedAt\n      isFavorite\n      recipeCategory {\n        id\n        name\n      }\n      recipeProducts {\n        amount\n        description\n        groupPosition\n        unit\n        kcal\n        activeUnitId\n        productId\n        product {\n          name\n          category\n          carbs\n          fat\n          kcal\n          protein\n          salt\n          sugar\n        }\n      }\n      recipeDescriptions {\n        position\n        text\n        header\n      }\n      recipeHeaderProducts {\n        position\n        text\n      }\n    }\n  }\n": types.GetRecipeDetailsDocument,
    "\n      query Units {\n        units(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    ": types.UnitsDocument,
    "\n  query getRecipeById($id: UUID!) {\n    recipe(id: $id) {\n      id\n      name\n      portions\n      recipeCategoryId\n      preparationTimeMin\n      totalTimeMin\n      recipeProducts {\n        id\n        productId\n        amount\n        activeUnitId\n        description\n        groupPosition\n        sortOrder\n      }\n      recipeDescriptions {\n        id\n        position\n        header\n        text\n      }\n      recipeHeaderProducts {\n        id\n        position\n        text\n      }\n    }\n  }\n": types.GetRecipeByIdDocument,
    "\n  mutation addRecipe($dto: RecipeCreateDtoInput!) {\n    createRecipe(dto: $dto) {\n      id\n    }\n  }\n": types.AddRecipeDocument,
    "\n  mutation updateRecipe($dto: RecipeUpdateDtoInput!) {\n    updateRecipe(dto: $dto) {\n      id\n    }\n  }\n": types.UpdateRecipeDocument,
    "\n  query recipeEditorProducts {\n    products {\n      id\n      name\n      productCategory {\n        name\n      }\n      productUnits {\n        id\n        unit {\n          name\n        }\n        isDefault\n      }\n    }\n  }\n": types.RecipeEditorProductsDocument,
    "\n    mutation CreateUnit($name: String!) {\n      createUnit(dto: { name: $name }) {\n        name\n      }\n    }\n  ": types.CreateUnitDocument,
    "\n    mutation UpdateUnit($id: UUID!, $name: String!) {\n      updateUnit(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  ": types.UpdateUnitDocument,
    "\n    mutation DeleteUnit($id: UUID!) {\n      deleteUnit(id: $id)\n    }\n  ": types.DeleteUnitDocument,
    "\n    mutation addRecipeCategory($name: String!) {\n      createRecipeCategory(dto: { name: $name }) {\n        id\n        name\n      }\n    }\n  ": types.AddRecipeCategoryDocument,
    "\n    mutation UpdateRecipeCategory($id: UUID!, $name: String!) {\n      updateRecipeCategory(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  ": types.UpdateRecipeCategoryDocument,
    "\n    mutation RemoveRecipeCategory($id: UUID!) {\n      removeRecipeCategory(id: $id)\n    }\n  ": types.RemoveRecipeCategoryDocument,
    "\n    mutation addCategory($name: String!) {\n      createProductCategory(dto: { name: $name }) {\n        id\n        name\n      }\n    }\n  ": types.AddCategoryDocument,
    "\n    mutation UpdateProductCategory($id: UUID!, $name: String!) {\n      updateProductCategory(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  ": types.UpdateProductCategoryDocument,
    "\n    mutation DeleteCategory($id: UUID!) {\n      removeProductCategory(id: $id)\n    }\n  ": types.DeleteCategoryDocument,
    "\n      mutation CreateLog($dto: FrontendLogCreateDtoInput!) {\n        createFrontendLog(dto: $dto) {\n          id\n        }\n      }\n    ": types.CreateLogDocument,
    "\n      mutation RemoveFrontendLogByID($id: UUID!) {\n        removeFrontendLog(id: $id)\n      }\n    ": types.RemoveFrontendLogByIdDocument,
    "\n    query Addresses {\n      addresses(order: { name: ASC }) {\n        name\n        city\n        street\n        id\n      }\n    }\n  ": types.AddressesDocument,
    "\n    query Descriptions {\n      description {\n        text\n        id\n      }\n    }\n  ": types.DescriptionsDocument,
    "\n  query TravelCost($where: TravelCostFilterInput, $order: [TravelCostSortInput!]) {\n    travelCost(where: $where, order: $order) {\n      id\n      addressId\n      date\n      description\n      isValidated\n      hasInvoice\n      price\n      address {\n        name\n        street\n        city\n      }\n    }\n  }\n": types.TravelCostDocument,
    "\n  mutation markRecipeCooked($recipeId: UUID!) {\n    markRecipeCooked(recipeId: $recipeId) {\n      id\n      cookedCount\n      lastCookedAt\n    }\n  }\n": types.MarkRecipeCookedDocument,
    "\n    query GetProducts($where: KeyValuePairOfStringAndListOfProductFilterInput) {\n      productsGrouped(where: $where) {\n        key\n        value {\n          id\n          carbs\n          fat\n          kcal\n          name\n          protein\n          salt\n          sugar\n          unit {\n            name\n          }\n          ean\n          amount\n          productUnits {\n            id\n            amount\n            unit {\n              name\n            }\n          }\n        }\n      }\n    }\n  ": types.GetProductsDocument,
    "\n    query recipes($first: Int!, $after: String, $where: RecipeFilterInput) {\n      recipes(first: $first, after: $after, where: $where, order: [{ name: ASC }]) {\n        nodes {\n          id\n          name\n          createdAt\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          isFavorite\n          recipeCategory {\n            name\n            id\n          }\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  ": types.RecipesDocument,
    "\n    query mostCookedRecipes($first: Int!) {\n      recipes(first: $first, where: { cookedCount: { gt: 0 } }, order: [{ cookedCount: DESC }, { lastCookedAt: DESC }]) {\n        nodes {\n          id\n          name\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          recipeCategory {\n            name\n            id\n          }\n        }\n      }\n    }\n  ": types.MostCookedRecipesDocument,
    "\n    query recentRecipes($first: Int!, $ids: [UUID!]!) {\n      recipes(first: $first, where: { id: { in: $ids } }) {\n        nodes {\n          id\n          name\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          recipeCategory {\n            name\n            id\n          }\n        }\n      }\n    }\n  ": types.RecentRecipesDocument,
    "\n    query FrontendLogs {\n      frontendLogs(order: { createdAt: DESC }) {\n        appVersion\n        createdAt\n        description\n        deviceId\n        deviceName\n        level\n        route\n        title\n        ip\n      }\n    }\n  ": types.FrontendLogsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddAddress($name: String!, $street: String!, $city: String!) {\n      createAddress(dto: { name: $name, street: $street, city: $city }) {\n        name\n        street\n        city\n      }\n    }\n  "): (typeof documents)["\n    mutation AddAddress($name: String!, $street: String!, $city: String!) {\n      createAddress(dto: { name: $name, street: $street, city: $city }) {\n        name\n        street\n        city\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddDescription($text: String!) {\n      createDescription(text: $text) {\n        text\n      }\n    }\n  "): (typeof documents)["\n    mutation AddDescription($text: String!) {\n      createDescription(text: $text) {\n        text\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AddTravelCost($price: Decimal, $description: String, $date: LocalDate, $addressId: UUID) {\n      createTravelCost(dto: { price: $price, description: $description, date: $date, addressId: $addressId }) {\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation AddTravelCost($price: Decimal, $description: String, $date: LocalDate, $addressId: UUID) {\n      createTravelCost(dto: { price: $price, description: $description, date: $date, addressId: $addressId }) {\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation RemoveAddress($id: UUID!) {\n      removeAddress(id: $id)\n    }\n  "): (typeof documents)["\n    mutation RemoveAddress($id: UUID!) {\n      removeAddress(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateAddress($id: UUID!, $name: String!, $street: String!, $city: String!) {\n      updateAddress(dto: { name: $name, street: $street, city: $city, id: $id }) {\n        name\n        street\n        city\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateAddress($id: UUID!, $name: String!, $street: String!, $city: String!) {\n      updateAddress(dto: { name: $name, street: $street, city: $city, id: $id }) {\n        name\n        street\n        city\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query AddressListing {\n      addresses {\n        id\n        name\n      }\n    }\n  "): (typeof documents)["\n    query AddressListing {\n      addresses {\n        id\n        name\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation RemoveDescription($id: UUID!) {\n      removeDescription(id: $id)\n    }\n  "): (typeof documents)["\n    mutation RemoveDescription($id: UUID!) {\n      removeDescription(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateDescription($text: String!, $id: UUID!) {\n      updateDescription(text: $text, id: $id) {\n        text\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateDescription($text: String!, $id: UUID!) {\n      updateDescription(text: $text, id: $id) {\n        text\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query DescriptionsListing {\n      description {\n        id\n        text\n      }\n    }\n  "): (typeof documents)["\n    query DescriptionsListing {\n      description {\n        id\n        text\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateTravelCostCheckboxes($id: UUID!, $isValidated: Boolean, $hasInvoice: Boolean) {\n      updateTravelCost(dto: { id: $id, isValidated: $isValidated, hasInvoice: $hasInvoice }) {\n        id\n        isValidated\n        hasInvoice\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateTravelCostCheckboxes($id: UUID!, $isValidated: Boolean, $hasInvoice: Boolean) {\n      updateTravelCost(dto: { id: $id, isValidated: $isValidated, hasInvoice: $hasInvoice }) {\n        id\n        isValidated\n        hasInvoice\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation RemoveTravelCost($id: UUID!) {\n      removeTravelCost(id: $id)\n    }\n  "): (typeof documents)["\n    mutation RemoveTravelCost($id: UUID!) {\n      removeTravelCost(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateTravelCost($id: UUID!, $price: Decimal, $addressId: UUID!, $date: LocalDate, $description: String) {\n      updateTravelCost(dto: { price: $price, addressId: $addressId, date: $date, description: $description, id: $id }) {\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateTravelCost($id: UUID!, $price: Decimal, $addressId: UUID!, $date: LocalDate, $description: String) {\n      updateTravelCost(dto: { price: $price, addressId: $addressId, date: $date, description: $description, id: $id }) {\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query localProductsByCode($code: String!) {\n    foodFactsProductByCode(code: $code) {\n      code\n      additionalData {\n        key\n        value\n      }\n      openFoodFactProduct {\n        brands\n        displayName\n        quantity\n        imageFrontSmallUrl\n        additionalProductData {\n          value\n          key\n        }\n        nutriments {\n          carbohydrates100g\n          sugars100g\n          energy100g\n          fat100g\n          energyKcal100g\n          proteins100g\n          salt100g\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query localProductsByCode($code: String!) {\n    foodFactsProductByCode(code: $code) {\n      code\n      additionalData {\n        key\n        value\n      }\n      openFoodFactProduct {\n        brands\n        displayName\n        quantity\n        imageFrontSmallUrl\n        additionalProductData {\n          value\n          key\n        }\n        nutriments {\n          carbohydrates100g\n          sugars100g\n          energy100g\n          fat100g\n          energyKcal100g\n          proteins100g\n          salt100g\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query foodFactsProductsBySearch($search: String!) {\n    foodFactsProductsBySearch(search: $search) {\n      additionalData {\n        value\n        key\n      }\n      products {\n        additionalProductData {\n          value\n          key\n        }\n        brands\n        categoriesTags\n        genericNameDe\n        manufacturingPlacesTags\n      }\n      count\n      page\n      pageCount\n      pageSize\n    }\n  }\n"): (typeof documents)["\n  query foodFactsProductsBySearch($search: String!) {\n    foodFactsProductsBySearch(search: $search) {\n      additionalData {\n        value\n        key\n      }\n      products {\n        additionalProductData {\n          value\n          key\n        }\n        brands\n        categoriesTags\n        genericNameDe\n        manufacturingPlacesTags\n      }\n      count\n      page\n      pageCount\n      pageSize\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query productUsageInRecipes($productId: UUID!) {\n    # Filter im Backend: die Liste ist paginiert (Standard 10), ungefiltert würden Rezepte fehlen\n    recipes(first: 50, where: { recipeProducts: { some: { productId: { eq: $productId } } } }) {\n      nodes {\n        id\n        name\n        recipeProducts {\n          productId\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query productUsageInRecipes($productId: UUID!) {\n    # Filter im Backend: die Liste ist paginiert (Standard 10), ungefiltert würden Rezepte fehlen\n    recipes(first: 50, where: { recipeProducts: { some: { productId: { eq: $productId } } } }) {\n      nodes {\n        id\n        name\n        recipeProducts {\n          productId\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation removeProduct($id: UUID!) {\n    removeProduct(id: $id)\n  }\n"): (typeof documents)["\n  mutation removeProduct($id: UUID!) {\n    removeProduct(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation removeCategory($id: UUID!) {\n      removeProductCategory(id: $id)\n    }\n  "): (typeof documents)["\n    mutation removeCategory($id: UUID!) {\n      removeProductCategory(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query getProductById($id: UUID!) {\n    product(id: $id) {\n      id\n      carbs\n      category\n      fat\n      kcal\n      name\n      protein\n      salt\n      sugar\n      ean\n      productUnits {\n        modifiedAt\n        createdAt\n        id\n        productId\n        amount\n        unitId\n        unit {\n          name\n        }\n        isDefault\n      }\n    }\n  }\n"): (typeof documents)["\n  query getProductById($id: UUID!) {\n    product(id: $id) {\n      id\n      carbs\n      category\n      fat\n      kcal\n      name\n      protein\n      salt\n      sugar\n      ean\n      productUnits {\n        modifiedAt\n        createdAt\n        id\n        productId\n        amount\n        unitId\n        unit {\n          name\n        }\n        isDefault\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation addProduct($dto: ProductCreateDtoInput!) {\n      createProduct(dto: $dto) {\n        name\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation addProduct($dto: ProductCreateDtoInput!) {\n      createProduct(dto: $dto) {\n        name\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation updateProduct($dto: ProductUpdateDtoInput!) {\n      updateProduct(dto: $dto) {\n        name\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation updateProduct($dto: ProductUpdateDtoInput!) {\n      updateProduct(dto: $dto) {\n        name\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation removeProductUnit($id: UUID!) {\n      removeProductUnit(id: $id)\n    }\n  "): (typeof documents)["\n    mutation removeProductUnit($id: UUID!) {\n      removeProductUnit(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation renameCategory($name: String!, $id: UUID!) {\n      updateProductCategory(dto: { id: $id, name: $name }) {\n        name\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation renameCategory($name: String!, $id: UUID!) {\n      updateProductCategory(dto: { id: $id, name: $name }) {\n        name\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation toggleRecipeFavorite($recipeId: UUID!) {\n    toggleRecipeFavorite(recipeId: $recipeId) {\n      id\n      isFavorite\n    }\n  }\n"): (typeof documents)["\n  mutation toggleRecipeFavorite($recipeId: UUID!) {\n    toggleRecipeFavorite(recipeId: $recipeId) {\n      id\n      isFavorite\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation removeRecipe($id: UUID!) {\n      removeRecipe(id: $id)\n    }\n  "): (typeof documents)["\n    mutation removeRecipe($id: UUID!) {\n      removeRecipe(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n      query ProductCategories {\n        productCategories(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    "): (typeof documents)["\n      query ProductCategories {\n        productCategories(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n      query recipeCategories {\n        recipeCategories(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    "): (typeof documents)["\n      query recipeCategories {\n        recipeCategories(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query getRecipeDetails($id: UUID!) {\n    recipe(id: $id) {\n      id\n      name\n      portions\n      totalKcal\n      preparationTimeMin\n      totalTimeMin\n      cookedCount\n      lastCookedAt\n      isFavorite\n      recipeCategory {\n        id\n        name\n      }\n      recipeProducts {\n        amount\n        description\n        groupPosition\n        unit\n        kcal\n        activeUnitId\n        productId\n        product {\n          name\n          category\n          carbs\n          fat\n          kcal\n          protein\n          salt\n          sugar\n        }\n      }\n      recipeDescriptions {\n        position\n        text\n        header\n      }\n      recipeHeaderProducts {\n        position\n        text\n      }\n    }\n  }\n"): (typeof documents)["\n  query getRecipeDetails($id: UUID!) {\n    recipe(id: $id) {\n      id\n      name\n      portions\n      totalKcal\n      preparationTimeMin\n      totalTimeMin\n      cookedCount\n      lastCookedAt\n      isFavorite\n      recipeCategory {\n        id\n        name\n      }\n      recipeProducts {\n        amount\n        description\n        groupPosition\n        unit\n        kcal\n        activeUnitId\n        productId\n        product {\n          name\n          category\n          carbs\n          fat\n          kcal\n          protein\n          salt\n          sugar\n        }\n      }\n      recipeDescriptions {\n        position\n        text\n        header\n      }\n      recipeHeaderProducts {\n        position\n        text\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n      query Units {\n        units(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    "): (typeof documents)["\n      query Units {\n        units(order: { name: ASC }) {\n          id\n          name\n        }\n      }\n    "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query getRecipeById($id: UUID!) {\n    recipe(id: $id) {\n      id\n      name\n      portions\n      recipeCategoryId\n      preparationTimeMin\n      totalTimeMin\n      recipeProducts {\n        id\n        productId\n        amount\n        activeUnitId\n        description\n        groupPosition\n        sortOrder\n      }\n      recipeDescriptions {\n        id\n        position\n        header\n        text\n      }\n      recipeHeaderProducts {\n        id\n        position\n        text\n      }\n    }\n  }\n"): (typeof documents)["\n  query getRecipeById($id: UUID!) {\n    recipe(id: $id) {\n      id\n      name\n      portions\n      recipeCategoryId\n      preparationTimeMin\n      totalTimeMin\n      recipeProducts {\n        id\n        productId\n        amount\n        activeUnitId\n        description\n        groupPosition\n        sortOrder\n      }\n      recipeDescriptions {\n        id\n        position\n        header\n        text\n      }\n      recipeHeaderProducts {\n        id\n        position\n        text\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation addRecipe($dto: RecipeCreateDtoInput!) {\n    createRecipe(dto: $dto) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation addRecipe($dto: RecipeCreateDtoInput!) {\n    createRecipe(dto: $dto) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation updateRecipe($dto: RecipeUpdateDtoInput!) {\n    updateRecipe(dto: $dto) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation updateRecipe($dto: RecipeUpdateDtoInput!) {\n    updateRecipe(dto: $dto) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query recipeEditorProducts {\n    products {\n      id\n      name\n      productCategory {\n        name\n      }\n      productUnits {\n        id\n        unit {\n          name\n        }\n        isDefault\n      }\n    }\n  }\n"): (typeof documents)["\n  query recipeEditorProducts {\n    products {\n      id\n      name\n      productCategory {\n        name\n      }\n      productUnits {\n        id\n        unit {\n          name\n        }\n        isDefault\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation CreateUnit($name: String!) {\n      createUnit(dto: { name: $name }) {\n        name\n      }\n    }\n  "): (typeof documents)["\n    mutation CreateUnit($name: String!) {\n      createUnit(dto: { name: $name }) {\n        name\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateUnit($id: UUID!, $name: String!) {\n      updateUnit(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateUnit($id: UUID!, $name: String!) {\n      updateUnit(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteUnit($id: UUID!) {\n      deleteUnit(id: $id)\n    }\n  "): (typeof documents)["\n    mutation DeleteUnit($id: UUID!) {\n      deleteUnit(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation addRecipeCategory($name: String!) {\n      createRecipeCategory(dto: { name: $name }) {\n        id\n        name\n      }\n    }\n  "): (typeof documents)["\n    mutation addRecipeCategory($name: String!) {\n      createRecipeCategory(dto: { name: $name }) {\n        id\n        name\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateRecipeCategory($id: UUID!, $name: String!) {\n      updateRecipeCategory(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateRecipeCategory($id: UUID!, $name: String!) {\n      updateRecipeCategory(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation RemoveRecipeCategory($id: UUID!) {\n      removeRecipeCategory(id: $id)\n    }\n  "): (typeof documents)["\n    mutation RemoveRecipeCategory($id: UUID!) {\n      removeRecipeCategory(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation addCategory($name: String!) {\n      createProductCategory(dto: { name: $name }) {\n        id\n        name\n      }\n    }\n  "): (typeof documents)["\n    mutation addCategory($name: String!) {\n      createProductCategory(dto: { name: $name }) {\n        id\n        name\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateProductCategory($id: UUID!, $name: String!) {\n      updateProductCategory(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateProductCategory($id: UUID!, $name: String!) {\n      updateProductCategory(dto: { name: $name, id: $id }) {\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteCategory($id: UUID!) {\n      removeProductCategory(id: $id)\n    }\n  "): (typeof documents)["\n    mutation DeleteCategory($id: UUID!) {\n      removeProductCategory(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n      mutation CreateLog($dto: FrontendLogCreateDtoInput!) {\n        createFrontendLog(dto: $dto) {\n          id\n        }\n      }\n    "): (typeof documents)["\n      mutation CreateLog($dto: FrontendLogCreateDtoInput!) {\n        createFrontendLog(dto: $dto) {\n          id\n        }\n      }\n    "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n      mutation RemoveFrontendLogByID($id: UUID!) {\n        removeFrontendLog(id: $id)\n      }\n    "): (typeof documents)["\n      mutation RemoveFrontendLogByID($id: UUID!) {\n        removeFrontendLog(id: $id)\n      }\n    "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Addresses {\n      addresses(order: { name: ASC }) {\n        name\n        city\n        street\n        id\n      }\n    }\n  "): (typeof documents)["\n    query Addresses {\n      addresses(order: { name: ASC }) {\n        name\n        city\n        street\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Descriptions {\n      description {\n        text\n        id\n      }\n    }\n  "): (typeof documents)["\n    query Descriptions {\n      description {\n        text\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query TravelCost($where: TravelCostFilterInput, $order: [TravelCostSortInput!]) {\n    travelCost(where: $where, order: $order) {\n      id\n      addressId\n      date\n      description\n      isValidated\n      hasInvoice\n      price\n      address {\n        name\n        street\n        city\n      }\n    }\n  }\n"): (typeof documents)["\n  query TravelCost($where: TravelCostFilterInput, $order: [TravelCostSortInput!]) {\n    travelCost(where: $where, order: $order) {\n      id\n      addressId\n      date\n      description\n      isValidated\n      hasInvoice\n      price\n      address {\n        name\n        street\n        city\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation markRecipeCooked($recipeId: UUID!) {\n    markRecipeCooked(recipeId: $recipeId) {\n      id\n      cookedCount\n      lastCookedAt\n    }\n  }\n"): (typeof documents)["\n  mutation markRecipeCooked($recipeId: UUID!) {\n    markRecipeCooked(recipeId: $recipeId) {\n      id\n      cookedCount\n      lastCookedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetProducts($where: KeyValuePairOfStringAndListOfProductFilterInput) {\n      productsGrouped(where: $where) {\n        key\n        value {\n          id\n          carbs\n          fat\n          kcal\n          name\n          protein\n          salt\n          sugar\n          unit {\n            name\n          }\n          ean\n          amount\n          productUnits {\n            id\n            amount\n            unit {\n              name\n            }\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    query GetProducts($where: KeyValuePairOfStringAndListOfProductFilterInput) {\n      productsGrouped(where: $where) {\n        key\n        value {\n          id\n          carbs\n          fat\n          kcal\n          name\n          protein\n          salt\n          sugar\n          unit {\n            name\n          }\n          ean\n          amount\n          productUnits {\n            id\n            amount\n            unit {\n              name\n            }\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query recipes($first: Int!, $after: String, $where: RecipeFilterInput) {\n      recipes(first: $first, after: $after, where: $where, order: [{ name: ASC }]) {\n        nodes {\n          id\n          name\n          createdAt\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          isFavorite\n          recipeCategory {\n            name\n            id\n          }\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  "): (typeof documents)["\n    query recipes($first: Int!, $after: String, $where: RecipeFilterInput) {\n      recipes(first: $first, after: $after, where: $where, order: [{ name: ASC }]) {\n        nodes {\n          id\n          name\n          createdAt\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          isFavorite\n          recipeCategory {\n            name\n            id\n          }\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query mostCookedRecipes($first: Int!) {\n      recipes(first: $first, where: { cookedCount: { gt: 0 } }, order: [{ cookedCount: DESC }, { lastCookedAt: DESC }]) {\n        nodes {\n          id\n          name\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          recipeCategory {\n            name\n            id\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    query mostCookedRecipes($first: Int!) {\n      recipes(first: $first, where: { cookedCount: { gt: 0 } }, order: [{ cookedCount: DESC }, { lastCookedAt: DESC }]) {\n        nodes {\n          id\n          name\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          recipeCategory {\n            name\n            id\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query recentRecipes($first: Int!, $ids: [UUID!]!) {\n      recipes(first: $first, where: { id: { in: $ids } }) {\n        nodes {\n          id\n          name\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          recipeCategory {\n            name\n            id\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    query recentRecipes($first: Int!, $ids: [UUID!]!) {\n      recipes(first: $first, where: { id: { in: $ids } }) {\n        nodes {\n          id\n          name\n          portions\n          totalTimeMin\n          preparationTimeMin\n          totalKcal\n          recipeCategory {\n            name\n            id\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query FrontendLogs {\n      frontendLogs(order: { createdAt: DESC }) {\n        appVersion\n        createdAt\n        description\n        deviceId\n        deviceName\n        level\n        route\n        title\n        ip\n      }\n    }\n  "): (typeof documents)["\n    query FrontendLogs {\n      frontendLogs(order: { createdAt: DESC }) {\n        appVersion\n        createdAt\n        description\n        deviceId\n        deviceName\n        level\n        route\n        title\n        ip\n      }\n    }\n  "];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;