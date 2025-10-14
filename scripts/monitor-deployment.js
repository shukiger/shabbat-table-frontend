#!/usr/bin/env node

/**
 * Manual Deployment Monitor
 * 
 * Run this script to manually check Vercel deployment status
 * and trigger fixes if needed.
 * 
 * Usage: node scripts/monitor-deployment.js
 */

const { execSync } = require('child_process');

console.log('🚀 Vercel Deployment Monitor');
console.log('============================');

// Check if we have the required environment variables
const requiredEnvVars = ['VERCEL_TOKEN', 'VERCEL_PROJECT_ID'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  console.log('❌ Missing required environment variables:');
  missingVars.forEach(varName => {
    console.log(`   - ${varName}`);
  });
  console.log('\n📋 Please set these in your GitHub repository secrets:');
  console.log('   1. Go to your GitHub repository');
  console.log('   2. Click Settings > Secrets and variables > Actions');
  console.log('   3. Add the following secrets:');
  console.log('      - VERCEL_TOKEN: Your Vercel API token');
  console.log('      - VERCEL_PROJECT_ID: Your Vercel project ID');
  process.exit(1);
}

console.log('✅ Environment variables configured');

// Check deployment status
try {
  console.log('\n🔍 Checking latest deployment status...');
  
  const deploymentInfo = execSync(
    `curl -s -H "Authorization: Bearer ${process.env.VERCEL_TOKEN}" \
    "https://api.vercel.com/v6/deployments?projectId=${process.env.VERCEL_PROJECT_ID}&limit=1"`,
    { encoding: 'utf8' }
  );
  
  const deployment = JSON.parse(deploymentInfo).deployments[0];
  
  if (deployment) {
    console.log(`📊 Deployment ID: ${deployment.uid}`);
    console.log(`📊 Status: ${deployment.state}`);
    console.log(`📊 Created: ${new Date(deployment.created).toLocaleString()}`);
    console.log(`📊 URL: ${deployment.url}`);
    
    if (deployment.state === 'ERROR') {
      console.log('\n❌ Deployment failed!');
      console.log('🔍 Fetching build logs to identify errors...');
      
      try {
        // Fetch build logs
        const logsInfo = execSync(
          `curl -s -H "Authorization: Bearer ${process.env.VERCEL_TOKEN}" \
          "https://api.vercel.com/v1/deployments/${deployment.uid}/events"`,
          { encoding: 'utf8' }
        );
        
        const logs = JSON.parse(logsInfo);
        let errorLogs = '';
        
        // Extract error messages from logs
        logs.forEach(log => {
          if (log.type === 'stdout' || log.type === 'stderr') {
            if (log.payload && log.payload.text) {
              const text = log.payload.text;
              if (text.includes('Type error:') || text.includes('Failed to compile') || text.includes('Error:')) {
                errorLogs += text + '\n';
              }
            }
          }
        });
        
        if (errorLogs) {
          console.log('📋 Found TypeScript errors in build logs:');
          console.log(errorLogs);
          
          // Pass errors to auto-fix script
          console.log('\n🔧 Running auto-fix script...');
          const { spawn } = require('child_process');
          const autoFix = spawn('node', ['scripts/auto-fix-typescript.js', errorLogs]);
          
          autoFix.stdout.on('data', (data) => {
            console.log(data.toString());
          });
          
          autoFix.stderr.on('data', (data) => {
            console.error(data.toString());
          });
          
          autoFix.on('close', (code) => {
            if (code === 0) {
              console.log('✅ Auto-fix script completed successfully');
              console.log('🚀 GitHub Actions will commit and deploy the fixes');
            } else {
              console.log('⚠️ Auto-fix script completed with warnings');
            }
          });
        } else {
          console.log('⚠️ No TypeScript errors found in logs');
        }
      } catch (logError) {
        console.log('⚠️ Could not fetch build logs:', logError.message);
      }
      
      console.log('🔧 GitHub Actions will automatically attempt to fix the issues.');
      console.log('📋 Check the Actions tab in your GitHub repository for progress.');
    } else if (deployment.state === 'READY') {
      console.log('\n✅ Deployment successful!');
      console.log(`🌐 Your site is live at: ${deployment.url}`);
    } else if (deployment.state === 'BUILDING') {
      console.log('\n⏳ Deployment in progress...');
      console.log('🔄 This may take a few minutes.');
    }
  } else {
    console.log('❌ No deployments found');
  }
  
} catch (error) {
  console.error('❌ Error checking deployment status:', error.message);
  console.log('\n🔧 Troubleshooting:');
  console.log('   1. Verify your VERCEL_TOKEN is correct');
  console.log('   2. Verify your VERCEL_PROJECT_ID is correct');
  console.log('   3. Check your Vercel project settings');
}

console.log('\n📋 Next steps:');
console.log('   - GitHub Actions will automatically monitor and fix errors');
console.log('   - Check the Actions tab in your GitHub repository');
console.log('   - Monitor your Vercel dashboard for deployment status');
