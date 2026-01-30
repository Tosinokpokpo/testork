#!/usr/bin/env node

/**
 * Genial College - Connection Verification Script
 * Verifies that all components are properly connected
 */

const axios = require('axios');
const { Client } = require('pg');
require('dotenv').config();

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function checkPostgres() {
  log('\n[1] Checking PostgreSQL Connection...', 'cyan');
  
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    log('✗ DATABASE_URL not set in .env', 'red');
    return false;
  }

  try {
    const client = new Client({ connectionString: databaseUrl });
    await client.connect();
    
    const result = await client.query('SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = \'public\'');
    const tableCount = result.rows[0].count;
    
    await client.end();
    
    log(`✓ PostgreSQL connected (${tableCount} tables found)`, 'green');
    return true;
  } catch (error) {
    log(`✗ PostgreSQL connection failed: ${error.message}`, 'red');
    return false;
  }
}

async function checkBackendApi() {
  log('\n[2] Checking Backend API...', 'cyan');
  
  const apiUrl = `http://localhost:${process.env.API_PORT || 3001}`;
  
  try {
    const response = await axios.get(apiUrl, { timeout: 5000 });
    log(`✓ Backend API is running on ${apiUrl}`, 'green');
    return true;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      log(`✗ Backend API is not running on ${apiUrl}`, 'red');
      log('  Start it with: npm run dev:api', 'yellow');
    } else {
      log(`✗ Backend API error: ${error.message}`, 'red');
    }
    return false;
  }
}

async function checkFrontendUrl() {
  log('\n[3] Checking Frontend URL...', 'cyan');
  
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    log('✗ NEXT_PUBLIC_API_URL not set in .env', 'red');
    return false;
  }

  log(`✓ Frontend API URL configured: ${apiUrl}`, 'green');
  return true;
}

async function checkEnvironmentVariables() {
  log('\n[4] Checking Environment Variables...', 'cyan');
  
  const required = [
    'DATABASE_URL',
    'API_PORT',
    'NODE_ENV',
    'NEXT_PUBLIC_API_URL',
    'JWT_SECRET',
  ];

  let allSet = true;
  
  required.forEach(variable => {
    if (process.env[variable]) {
      log(`✓ ${variable} is set`, 'green');
    } else {
      log(`✗ ${variable} is not set`, 'red');
      allSet = false;
    }
  });

  return allSet;
}

async function runChecks() {
  log('\n' + '='.repeat(60), 'blue');
  log('Genial College - Connection Verification', 'blue');
  log('='.repeat(60), 'blue');

  const results = [];
  
  results.push(await checkEnvironmentVariables());
  results.push(await checkPostgres());
  results.push(await checkBackendApi());
  results.push(await checkFrontendUrl());

  log('\n' + '='.repeat(60), 'blue');
  
  const allPassed = results.every(r => r);
  
  if (allPassed) {
    log('✓ All checks passed! Ready to start development.', 'green');
    log('\nStart your application with:', 'yellow');
    log('  npm run dev', 'yellow');
  } else {
    log('✗ Some checks failed. See above for details.', 'red');
    log('\nCommon issues:', 'yellow');
    log('  1. PostgreSQL not running', 'yellow');
    log('  2. Backend API not started', 'yellow');
    log('  3. Environment variables not configured', 'yellow');
  }
  
  log('\n' + '='.repeat(60) + '\n', 'blue');
}

// Run if postgres is installed, skip gracefully if not
runChecks().catch(error => {
  log(`\n✗ Error during verification: ${error.message}`, 'red');
  process.exit(1);
});
