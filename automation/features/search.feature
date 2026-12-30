@SQ-1
Feature: Product search and product details

  @SEARCH-P01
  Scenario: SEARCH-P01 - Search the catalog by a product keyword
    Given the ShopEasy catalog is open
    And the demo fault is set to Success
    When I search for "speaker"
    Then the catalog should show 1 matching product
    And the result should contain "Pocket Bluetooth Speaker"

  @SEARCH-P02
  Scenario: SEARCH-P02 - Filter search results by category
    Given the ShopEasy catalog is open
    When I select the "Books" category
    Then the catalog should show only "The Thoughtful Trail", "Practical TypeScript", "Small Kitchen Secrets", and "Maps of the Mind"

  @SEARCH-P03
  Scenario: SEARCH-P03 - Filter products by a price range
    Given the ShopEasy catalog is open
    When I select the "Electronics" category
    And I set the minimum price to "30"
    And I set the maximum price to "50"
    Then every displayed product price should be between 30 and 50
    And the catalog should show "Pocket Bluetooth Speaker", "USB-C Charging Hub", and "Smart Desk Lamp"

  @SEARCH-P04
  Scenario: SEARCH-P04 - Combine minimum-rating and in-stock filters
    Given the ShopEasy catalog is open
    When I select the "Electronics" category
    And I select the "4.5 stars" minimum rating
    And I enable the in-stock-only filter
    Then the catalog should show "Pocket Bluetooth Speaker" and "Wireless Headphones"
    And no out-of-stock Electronics product should be displayed

  @SEARCH-P05
  Scenario: SEARCH-P05 - Sort catalog results by relevance, price, and rating
    Given the ShopEasy catalog is open
    When I select the "Electronics" category
    And I sort by "Price: low to high"
    Then the Electronics prices should be in ascending order
    When I sort by "Price: high to low"
    Then the Electronics prices should be in descending order
    When I sort by "Rating"
    Then the catalog should remain available with the selected Rating mode
    When I sort by "Relevance"
    Then the catalog should remain available with the selected Relevance mode

  @SEARCH-P06
  Scenario: SEARCH-P06 - View product details and confirm out-of-stock purchase is blocked
    Given the ShopEasy catalog is open
    When I open the "Smart Desk Lamp" product
    Then the product title should be "Smart Desk Lamp"
    And the product image should be visible
    And the product description should be "An adjustable lamp with warm and cool light modes."
    And the product price should be "$34.50"
    And the product should show "Out of stock"
    And Add to Cart should be disabled

  @SEARCH-N01
  Scenario: SEARCH-N01 - Show the empty-results message for a non-matching keyword
    Given the ShopEasy catalog is open
    When I search for "zz-no-product-987"
    Then the catalog should show 0 matching products
    And I should see "No products found"

  @SEARCH-N02
  Scenario: SEARCH-N02 - Handle an unknown product with a catalog recovery path
    Given the ShopEasy app is available
    When I navigate to the unknown product "http://localhost:5173/products/unknown-product"
    Then I should see "Product not found"
    And the "Return to catalog" recovery link should be visible
    When I activate "Return to catalog"
    Then I should be on the ShopEasy catalog
