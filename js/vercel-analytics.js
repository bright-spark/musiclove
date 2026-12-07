/**
 * Vercel Web Analytics initialization
 * This module initializes Vercel Web Analytics for the application
 */
import { inject } from '@vercel/analytics';

// Initialize Vercel Analytics
inject({
  mode: 'auto', // Automatically detect environment (production/development)
});
