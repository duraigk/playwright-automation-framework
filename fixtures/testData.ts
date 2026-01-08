/**
 * Test Data Management
 * Demonstrates:
 * - Centralized test data
 * - Data-driven testing support
 */

export const TestData = {
  // Valid users
  validUsers: {
    standard: {
      username: 'standard_user',
      password: 'secret_sauce'
    },
    problemUser: {
      username: 'problem_user',
      password: 'secret_sauce'
    },
    performanceGlitch: {
      username: 'performance_glitch_user',
      password: 'secret_sauce'
    }
  },

  // Invalid users
  invalidUsers: {
    lockedOut: {
      username: 'locked_out_user',
      password: 'secret_sauce',
      expectedError: 'Epic sadface: Sorry, this user has been locked out.'
    },
    invalidCredentials: {
      username: 'invalid_user',
      password: 'invalid_password',
      expectedError: 'Epic sadface: Username and password do not match any user in this service'
    },
    emptyUsername: {
      username: '',
      password: 'secret_sauce',
      expectedError: 'Epic sadface: Username is required'
    },
    emptyPassword: {
      username: 'standard_user',
      password: '',
      expectedError: 'Epic sadface: Password is required'
    }
  },

  // Product data
  products: {
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTshirt: 'Sauce Labs Bolt T-Shirt',
    fleeceJacket: 'Sauce Labs Fleece Jacket',
    onesie: 'Sauce Labs Onesie',
    tshirtRed: 'Test.allTheThings() T-Shirt (Red)'
  },

  // Checkout data
  checkout: {
    valid: {
      firstName: 'John',
      lastName: 'Doe',
      postalCode: '12345'
    },
    anotherValid: {
      firstName: 'Jane',
      lastName: 'Smith',
      postalCode: '67890'
    }
  },

  // Sort options
  sortOptions: {
    nameAscending: 'az',
    nameDescending: 'za',
    priceLowToHigh: 'lohi',
    priceHighToLow: 'hilo'
  }
};

export default TestData;