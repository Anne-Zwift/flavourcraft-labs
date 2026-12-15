# FlavourCraft Labs – API Research

## Project Information

- **Researcher:** Camilla Pugh
- **Team:** Team Beta
- **GitHub Issue:** #23 – Research Recipe API & Response Structure
- **Research Sprint:** Sprint 1
- **Research Scope:** Sprint 1 and Sprint 2
- **Date:** 15/12/2026

## 1. Research Objective

The purpose of this research is to investigate the
Noroff Recipe API before implementing the application's
required functionality for Sprint 1 and Sprint 2.

The research covers:

- Required endpoints and authentication
- Recipe response structures and data types
- Search and filtering
- Pagination and sorting
- Error handling and rate limits
- Missing and inconsistent data
- API limitations
- Development, design and QA recommendations

## 2. API Overview

The application will use version 2 of the Noroff API
to retrieve and display recipe information dynamically.

### API Resources

- Base URL: https://v2.api.noroff.dev
- Recipe endpoint: https://v2.api.noroff.dev/recipe-book/recipes
- Documentation: https://docs.noroff.dev/docs/v2/recipe-book/recipes

### Research Scope

#### Sprint 1

- Retrieve recipe collections
- Real-time text search
- Category filtering
- Pagination
- Recipe data structure

#### Sprint 2

- Retrieve individual recipes
- Ingredients and cooking instructions
- Preparation and cooking times
- Dietary tags
- Recipe data for SEO and structured data
- Recipe data for locally saved favourites

Favourites will be implemented using localStorage,
as specified in the assignment brief.

This research focuses on the API functionality
required for the project's MVP. Authenticated features
that are outside the current project scope are excluded.

## 3. Endpoints and Authentication

### Required Endpoints

| Method | Endpoint                  | Purpose                       | Sprint |
| ------ | ------------------------- | ----------------------------- | ------ |
| GET    | /recipe-book/recipes      | Retrieve recipe collections   | 1      |
| GET    | /recipe-book/recipes/{id} | Retrieve an individual recipe | 2      |

Both endpoints retrieve data without modifying
the existing recipes.

### Authentication

The required GET endpoints are publicly accessible
and do not require authentication or an API key.

Creating, updating and deleting recipes requires
authentication. These operations are outside the
scope of the current MVP.

User registration and login are therefore not
required for the planned functionality.

### Query Parameters

The recipe collection endpoint supports the
following documented filtering parameters:

| Parameter  | Type   | Purpose                      |
| ---------- | ------ | ---------------------------- |
| search     | string | Search for recipes           |
| category   | string | Filter recipes by category   |
| difficulty | string | Filter recipes by difficulty |

The endpoint also supports pagination and sorting.

The behaviour of these parameters was investigated
during API testing, with results documented in Section 6.

## 4. Endpoint Testing

Testing was carried out using a web browser to verify
the behaviour and response structures of the required
API endpoints.

### 4.1 Get All Recipes

**Method:** GET

**Endpoint:**
https://v2.api.noroff.dev/recipe-book/recipes

**Test date:** 15/12/2026

**Expected result:**

- Retrieve a collection of recipes.
- Return recipe data in JSON format.
- Provide pagination metadata.
- Allow access without authentication.

**Actual result:**

- Successfully retrieved 58 recipes.
- Recipe data was returned as an array.
- Pagination metadata was included.
- Authentication was not required.

**Test result:** Passed.

#### Pagination Metadata

| Property     | Returned value |
| ------------ | -------------- |
| isFirstPage  | true           |
| isLastPage   | true           |
| currentPage  | 1              |
| previousPage | null           |
| nextPage     | null           |
| pageCount    | 1              |
| totalCount   | 58             |

The number of recipes may change over time.
The application should not rely on a fixed number
of recipes or pages.

### 4.2 Get a Single Recipe

**Method:** GET

**Endpoint:**
https://v2.api.noroff.dev/recipe-book/recipes/{id}

**Test URL:**
https://v2.api.noroff.dev/recipe-book/recipes/4fa13a50-daaf-460b-a49f-8952bdbd0566

**Test date:** 15/12/2026

**Expected result:**

- Retrieve one recipe using its unique ID.
- Return complete recipe information.
- Allow access without authentication.
- Return the recipe as an object rather than an array.

**Actual result:**

- Successfully retrieved Strawberry sorbet with mint.
- The returned ID matches the requested ID.
- All expected recipe properties were returned.
- Recipe data was returned as a single object.
- The meta object was empty.
- Authentication was not required.

**Test result:** Passed.

#### Returned Recipe Information

| Property         | Returned value              |
| ---------------- | --------------------------- |
| Title            | Strawberry sorbet with mint |
| Preparation time | 2 minutes                   |
| Cooking time     | 3 minutes                   |
| Servings         | 3                           |
| Difficulty       | Easy                        |
| Category         | Dessert                     |
| Ingredients      | 5                           |
| Instructions     | 3                           |
| Tags             | Quick, Healthy, Sorbet      |
| Image            | Available                   |
| Comments         | Empty array                 |
| Favourite count  | 0                           |

The endpoint provides the information required to
build individual recipe detail pages during Sprint 2.

The application can use the unique recipe ID to
retrieve and display the selected recipe.

## 5. Response Structure and Data Types

### 5.1 Recipe Properties

The following properties were identified in the
recipe collection and individual recipe responses.

| Property     | Data Type        | Description                 |
| ------------ | ---------------- | --------------------------- |
| id           | string           | Unique recipe identifier    |
| title        | string           | Recipe name                 |
| description  | string           | Recipe description          |
| prepTime     | number           | Preparation time in minutes |
| cookTime     | number           | Cooking time in minutes     |
| servings     | number           | Number of servings          |
| difficulty   | string           | Recipe difficulty level     |
| category     | string           | Recipe category             |
| ingredients  | array of objects | Recipe ingredients          |
| instructions | array of strings | Cooking instructions        |
| tags         | array of strings | Additional recipe labels    |
| image        | object or null   | Recipe image information    |
| owner        | object           | Recipe creator information  |
| comments     | array of objects | Recipe comments             |
| \_count      | object           | Favourite count             |
| created      | string           | Creation timestamp          |
| updated      | string           | Last updated timestamp      |

### 5.2 Ingredient Structure

Each ingredient contains the following properties:

| Property | Data Type | Description      |
| -------- | --------- | ---------------- |
| name     | string    | Ingredient name  |
| quantity | number    | Required amount  |
| unit     | string    | Measurement unit |

Example from the API response:

```json
{
  "name": "icing sugar",
  "unit": "tbsp",
  "quantity": 2
}
```

Ingredient quantities can include decimal values.

### 5.3 Image Structure

When an image is available, it contains:

| Property | Data Type | Description      |
| -------- | --------- | ---------------- |
| url      | string    | Image URL        |
| alt      | string    | Alternative text |

The image property can also return null.

The application must handle missing images
and image loading failures.

### 5.4 Response Structure

The recipe collection endpoint returns:

- data: An array of recipe objects.
- meta: An object containing pagination metadata.

The individual recipe endpoint returns:

- data: A single recipe object.
- meta: An empty object.

Separate TypeScript response types should be
created to accommodate these differences.

### 5.5 Additional Data

The API also returns recipe owner information,
comments, timestamps and favourite counts.

These properties are not essential to the core
recipe discovery functionality.

Unnecessary personal information, such as owner
email addresses, should not be displayed.

### 5.6 Calculated Data

The API does not provide a separate total time
property.

Total recipe time can be calculated by adding
prepTime and cookTime together.

Missing or potentially incomplete time values
must be considered when displaying total time.

## 6. Search, Filtering, Pagination and Sorting

Practical tests were conducted on 15/12/2026 to
investigate the behaviour of the recipe collection
endpoint and its available query parameters.

### 6.1 Search Functionality

| Query                | Results | Findings                           |
| -------------------- | ------- | ---------------------------------- |
| search=pizza         | 3       | Title matching supported           |
| search=pancetta      | 2       | Search extends beyond titles       |
| search=icing%20sugar | 0       | Ingredient-only match not returned |
| search=refreshing    | 3       | Description matching supported     |
| search=Vegetarian    | 0       | Tag-only matches not returned      |
| search=PIZZA         | 3       | Same results as lowercase pizza    |

The tests confirmed that the API supports searching
recipe titles and descriptions.

The isolated ingredient and tag searches did not
return known matching recipes. Therefore, the built-in
search should not be relied upon for ingredient or
dietary tag matching.

Search was case-insensitive for the tested terms.

### 6.2 Category Filtering

| Query              | Results |
| ------------------ | ------- |
| category=Breakfast | 7       |
| category=breakfast | 7       |

Both requests returned the same seven recipes.

Category filtering was case-insensitive for the
tested category.

Category values should still be normalised within
the application to prevent duplicate filter options
caused by inconsistent capitalisation.

### 6.3 Difficulty Filtering

| Query           | Results |
| --------------- | ------- |
| difficulty=Hard | 7       |

All seven returned recipes had Hard as their
difficulty level.

Difficulty filtering is available if required by
the approved application design.

### 6.4 Combined Search and Filtering

| Query                           | Results |
| ------------------------------- | ------- |
| search=pizza                    | 3       |
| search=pizza&category=Dinner    | 3       |
| search=pizza&category=Breakfast | 0       |

The tests confirmed that search and category
parameters can be combined.

Recipes must satisfy both conditions to appear
in the results for the tested queries.

### 6.5 Empty Search Results

Several searches returned no matching recipes.

The API returned:

- An empty data array.
- totalCount: 0
- pageCount: 0
- isFirstPage: true
- isLastPage: true
- previousPage: null
- nextPage: null

No matching results should be treated as a valid
response rather than an API error.

The application should display a helpful empty
state and allow users to adjust or reset filters.

### 6.6 Pagination

The API supports the following pagination parameters:

| Parameter | Purpose                    |
| --------- | -------------------------- |
| limit     | Number of recipes per page |
| page      | Requested page number      |

The following requests were tested:

| Query          | Recipes returned | Current page |
| -------------- | ---------------- | ------------ |
| limit=5        | 5                | 1            |
| limit=5&page=2 | 5                | 2            |

Both requests reported:

- Total recipe count: 58
- Total page count: 12

The second page returned five different recipes
with no overlapping recipe IDs.

Pagination metadata should be used to determine
whether additional pages are available.

The application must not rely on a fixed recipe
count or page count.

The documented default and maximum limit is 100
recipes per request. Pagination must therefore be
supported if the dataset grows beyond this limit.

### 6.7 Sorting

The API supports the following documented sorting
parameters:

| Parameter      | Purpose             |
| -------------- | ------------------- |
| sort           | Property to sort by |
| sortOrder=asc  | Ascending order     |
| sortOrder=desc | Descending order    |

Tested query:

sort=title&sortOrder=asc&limit=5

Returned recipes:

1. Avocado Pistachio Chocolate Chip Muffins
2. Banana Smoothie
3. Banana Split 2
4. Beef Wellington
5. Beef Wellington

The test confirmed ascending alphabetical sorting
and compatibility with pagination.

Descending sorting is documented but was not
practically tested.

### 6.8 Search and Filtering Recommendations

- Use the available search parameter for title
  and description searches, where appropriate.
- Consider client-side ingredient and tag filtering
  to support the client's recipe discovery objectives.
- Normalise search terms and category values.
- Support combined search and category filtering.
- Ensure filtering considers the complete recipe
  collection, not only the first page.
- Reset pagination when search terms or filters change.
- Provide a clear empty state for unmatched searches.
- Avoid unnecessary API requests during real-time
  searches.

The final implementation approach should be agreed
upon by the development team.

### Additional Documentation

https://docs.noroff.dev/docs/v2/pagination-sorting

## 7. Error Handling and Rate Limits

### 7.1 Unsuccessful API Requests

The API returns structured error responses when
a request is unsuccessful.

The documented error structure includes:

| Property         | Data Type        | Description             |
| ---------------- | ---------------- | ----------------------- |
| errors           | array of objects | Details of the errors   |
| errors[].message | string           | Error description       |
| status           | string           | HTTP status description |
| statusCode       | number           | HTTP status code        |

### 7.2 Missing Recipe Test

**Method:** GET

**Test URL:**
https://v2.api.noroff.dev/recipe-book/recipes/00000000-0000-0000-0000-000000000000

**Test date:** 15/12/2026

**Expected result:** 404 Not Found.

**Actual response:**

```json
{
  "errors": [
    {
      "message": "No recipe with such ID"
    }
  ],
  "status": "Not Found",
  "statusCode": 404
}
```

**Test result:** Passed.

The API returned the expected error response
when requesting a nonexistent recipe.

### 7.3 Relevant HTTP Status Codes

| Status Code | Meaning               | Recommended Handling               |
| ----------- | --------------------- | ---------------------------------- |
| 200         | OK                    | Display returned recipe data       |
| 400         | Bad Request           | Handle invalid requests            |
| 404         | Not Found             | Display a recipe not found message |
| 429         | Too Many Requests     | Wait before retrying               |
| 500         | Internal Server Error | Display an error and retry option  |

The 404 error was practically tested. Other error
codes are included as implementation considerations.

### 7.4 API Rate Limits

A specific numerical rate limit for the Recipe API
could not be confirmed in the official documentation
reviewed.

Rate limits were not deliberately triggered during
testing to avoid unnecessary requests to the shared API.

Recommendations:

- Avoid unnecessary and duplicate API requests.
- Consider caching recipe data where appropriate.
- Use debouncing if search requests are sent to the API.
- Consider client-side filtering for smaller datasets.
- Handle 429 responses appropriately.
- Respect Retry-After headers when provided.
- Avoid unlimited automatic retries.

### 7.5 Error Handling Recommendations

The application should:

- Check the HTTP response status before using data.
- Display appropriate loading states.
- Handle unsuccessful API requests gracefully.
- Display a not-found state for missing recipes.
- Provide retry options for temporary failures.
- Handle network connection failures.
- Distinguish empty search results from API errors.
- Avoid displaying unnecessary technical error details
  to users.

### Additional Documentation

https://docs.noroff.dev/docs/v2/errors

## 8. Data Quality and API Limitations

### 8.1 Dataset Overview

The initial API response contained 58 recipes.

The dataset contains user-generated content,
including complete recipes, incomplete recipes,
test entries and placeholder content.

The following data quality issues were identified
during research on 15/12/2026.

### 8.2 Missing and Incomplete Data

| Issue                                            | Recipes Affected |
| ------------------------------------------------ | ---------------- |
| Missing images (null)                            | 5                |
| Empty descriptions                               | 4                |
| Empty tag arrays                                 | 18               |
| Both preparation and cooking times set to zero   | 4                |
| Instructions stating "No instructions provided." | 8                |
| One or more empty ingredient units               | 10               |

These figures represent the dataset at the time
of testing and may change.

The application should handle incomplete data
without breaking the layout or functionality.

### 8.3 Category Values

The following category values were identified:

| Category  | Recipe Count |
| --------- | ------------ |
| Dinner    | 22           |
| dinner    | 3            |
| Lunch     | 12           |
| Breakfast | 7            |
| Dessert   | 3            |
| dessert   | 4            |
| Drink     | 3            |
| Italian   | 2            |
| Snack     | 1            |
| snack     | 1            |
| Total     | 58           |

Category values contain inconsistent capitalisation.

Category names should be normalised when creating
filter options to avoid displaying duplicates.

Some recipes also have potentially inappropriate
category assignments.

### 8.4 Duplicate and Placeholder Content

The dataset contains:

- Duplicate recipe titles.
- Test recipes.
- Placeholder ingredients.
- Incomplete cooking instructions.
- Inconsistent ingredient units.
- Inconsistent category and tag values.

Recipes with identical titles can have different
unique IDs.

Recipe IDs should therefore be used as unique
identifiers throughout the application.

The team should agree on how to handle test
recipes and incomplete recipe content.

### 8.5 Information Not Available

The following dedicated properties were not
identified in the recipe responses:

- Star ratings
- Nutritional information
- Calorie information
- Verified allergen information
- Total recipe time

Total recipe time can be calculated using
prepTime and cookTime.

The API provides favourite counts through
the \_count.favorites property. However,
favourite counts are not equivalent to ratings.

Unavailable information must not be fabricated
or presented as verified information.

### 8.6 Search Limitations

Practical testing confirmed title and
description matching.

Isolated ingredient and tag searches did not
return known matching recipes.

Additional filtering logic may therefore be
required to support ingredient discovery and
dietary preferences.

### 8.7 Client Requirements and API Capabilities

| Client Requirement               | API Capability                    |
| -------------------------------- | --------------------------------- |
| Browse recipes                   | Supported                         |
| Search recipe titles             | Supported                         |
| Search descriptions              | Supported                         |
| Search by ingredients            | Additional filtering required     |
| Category filtering               | Supported                         |
| Dietary preferences              | Additional tag filtering required |
| Preparation and cooking times    | Available                         |
| Ingredients and quantities       | Available, some incomplete        |
| Cooking instructions             | Available, some incomplete        |
| Recipe images                    | Available, some missing           |
| Saved recipes                    | Implement using localStorage      |
| Star ratings for structured data | No dedicated rating field         |

Dietary tags are user-generated and should
not be treated as verified allergen information.

### 8.8 Research Limitations

The findings are based on the API responses
available during testing.

External image URLs were not individually
tested for successful loading.

A specific numerical API rate limit could
not be confirmed.

The dataset and its contents may change
throughout the project.

## 9. Development, Design and QA Recommendations

### 9.1 Development Recommendations

#### TypeScript and API Integration

- Create reusable TypeScript types for recipe data.
- Create separate types for collection and individual
  recipe responses.
- Account for nullable image properties.
- Support decimal ingredient quantities.
- Create reusable API fetching functions.
- Use recipe IDs as unique identifiers.
- Use pagination metadata to retrieve additional pages.
- Avoid unnecessary and duplicate API requests.
- Handle unsuccessful requests and network failures.

#### Search and Filtering

- Support case-insensitive text search.
- Normalise category values and filter options.
- Support combined search and category filtering.
- Consider client-side filtering to support ingredient
  and dietary tag matching.
- Ensure filtering considers the complete recipe
  collection.
- Reset pagination when search terms or filters change.

#### Sprint 2 Functionality

- Use recipe IDs for individual recipe routes.
- Retrieve individual recipe data when required.
- Calculate total recipe time from prepTime and cookTime.
- Implement saved recipes using localStorage.
- Use available recipe data for dynamic SEO metadata
  and Recipe JSON-LD.
- Do not include fabricated ratings in structured data.

### 9.2 Design Recommendations

The application design should accommodate both
complete and incomplete recipe data.

- Provide fallback images for missing or broken images.
- Ensure recipe cards remain consistent when data
  is incomplete.
- Design loading, error and empty-result states.
- Design a recipe not found state.
- Accommodate long recipe titles and descriptions.
- Accommodate varying ingredient and instruction lengths.
- Provide clear search and category filtering controls.
- Provide an option to reset search and filters.
- Avoid displaying unavailable ratings or nutrition data.
- Avoid presenting dietary tags as verified allergen
  information.

### 9.3 Quality Assurance Recommendations

The manual QA test plan should include the following
API-related scenarios:

| Test Scenario               | Expected Behaviour                         |
| --------------------------- | ------------------------------------------ |
| Successful API request      | Recipe data displayed                      |
| Loading data                | Appropriate loading indicator              |
| Search by title             | Matching recipes displayed                 |
| Search by description       | Matching recipes displayed                 |
| Ingredient search           | Matches according to agreed implementation |
| Category filtering          | Correct category results                   |
| Combined search and filters | Correct combined results                   |
| No matching results         | Helpful empty state                        |
| Reset filters               | Restore unfiltered results                 |
| Pagination                  | Correct results without duplication        |
| Missing recipe ID           | Recipe not found state                     |
| Missing image               | Fallback image displayed                   |
| Broken image URL            | Fallback image displayed                   |
| Empty description           | Layout remains functional                  |
| Empty tags                  | Layout remains functional                  |
| Incomplete instructions     | Appropriate fallback message               |
| Duplicate recipe titles     | Correct recipes identified by ID           |
| Network failure             | Error message and retry option             |
| Rate limit response         | Graceful error handling                    |
| Saved recipes               | Persist after page refresh                 |

These scenarios are recommendations for future
application testing and have not yet been tested
against the application.

### 9.4 Team Decisions Required

The following implementation decisions should be
discussed and agreed upon by the team:

- API-side or client-side search and filtering.
- Pagination and recipe loading strategy.
- Handling of test and placeholder recipes.
- Presentation of missing or incomplete recipe data.
- Fallback images and empty states.
- Scope of ingredient and dietary tag filtering.
- Handling unavailable ratings in SEO structured data.

The final approach should meet the client requirements
while maintaining usability, performance and
manageable development complexity.

## 10. Conclusion

The research confirmed that the Noroff Recipe API
provides the core functionality and recipe data
required for Sprint 1 and Sprint 2.

The recipe collection and individual recipe
endpoints were successfully tested without
authentication.

Practical testing confirmed support for:

- Recipe collection retrieval
- Individual recipe retrieval
- Title and description searches
- Category filtering
- Difficulty filtering
- Combined search and category filtering
- Pagination and result limits
- Ascending alphabetical sorting
- Structured error responses

The research also identified limitations involving
ingredient and tag searches, missing images,
incomplete recipe information and inconsistent
data values.

Additional filtering logic and appropriate fallback
states should be considered during development.

The findings provide a foundation for TypeScript
interfaces, API integration, search functionality,
interface design and quality assurance testing.

The API is suitable for the planned MVP, provided
that the identified limitations are considered
during implementation.

The findings and recommendations will be shared
with the team to support development decisions
throughout the project.
