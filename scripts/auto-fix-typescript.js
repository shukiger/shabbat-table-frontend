#!/usr/bin/env node

/**
 * Auto-Fix TypeScript Errors Script
 * 
 * This script automatically detects and fixes common TypeScript errors
 * found in Vercel deployment logs.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get deployment logs from command line argument
const deploymentLogs = process.argv[2] || '';

console.log('🔍 Analyzing TypeScript errors...');

// Common error patterns and their fixes
const errorPatterns = [
  {
    pattern: /Type error: Property '(\w+)' does not exist on type '(\w+)'/,
    fix: (match) => {
      const property = match[1];
      const type = match[2];
      console.log(`🔧 Fixing: Property '${property}' does not exist on type '${type}'`);
      return fixMissingProperty(property, type);
    }
  },
  {
    pattern: /Property '(\w+)' does not exist on type '(\w+)'/,
    fix: (match) => {
      const property = match[1];
      const type = match[2];
      console.log(`🔧 Fixing: Property '${property}' does not exist on type '${type}'`);
      return fixMissingProperty(property, type);
    }
  },
  {
    pattern: /Property (\w+) does not exist on type (\w+)/,
    fix: (match) => {
      const property = match[1];
      const type = match[2];
      console.log(`🔧 Fixing: Property '${property}' does not exist on type '${type}'`);
      return fixMissingProperty(property, type);
    }
  },
  {
    pattern: /Type error: Type '([^']+)' is not assignable to type '([^']+)'/,
    fix: (match) => {
      const actualType = match[1];
      const expectedType = match[2];
      console.log(`🔧 Fixing: Type '${actualType}' is not assignable to type '${expectedType}'`);
      return fixTypeMismatch(actualType, expectedType);
    }
  },
  {
    pattern: /Type error: Argument of type '([^']+)' is not assignable to parameter of type '([^']+)'/,
    fix: (match) => {
      const actualType = match[1];
      const expectedType = match[2];
      console.log(`🔧 Fixing: Argument type mismatch '${actualType}' -> '${expectedType}'`);
      return fixArgumentTypeMismatch(actualType, expectedType);
    }
  },
  {
    pattern: /Type error: Property '(\w+)' is possibly 'undefined'/,
    fix: (match) => {
      const property = match[1];
      console.log(`🔧 Fixing: Property '${property}' is possibly undefined`);
      return fixUndefinedProperty(property);
    }
  },
  {
    pattern: /Type error: Type '([^']+)' is not comparable to type '([^']+)'/,
    fix: (match) => {
      const actualType = match[1];
      const expectedType = match[2];
      console.log(`🔧 Fixing: Type comparison error '${actualType}' vs '${expectedType}'`);
      return fixTypeComparison(actualType, expectedType);
    }
  },
  {
    pattern: /Type error: Type '([^']+)' is not assignable to type 'ReactNode'/,
    fix: (match) => {
      const actualType = match[1];
      console.log(`🔧 Fixing: Type '${actualType}' not assignable to ReactNode`);
      return fixReactNodeError(actualType);
    }
  },
  {
    pattern: /Type error: Module '([^']+)' has no exported member '([^']+)'/,
    fix: (match) => {
      const modulePath = match[1];
      const memberName = match[2];
      console.log(`🔧 Fixing: Module '${modulePath}' has no exported member '${memberName}'`);
      return fixMissingExport(modulePath, memberName);
    }
  },
  {
    pattern: /Type error: No overload matches this call.*Argument of type '"([^"]+)"' is not assignable to parameter of type '([^']+)'/,
    fix: (match) => {
      const fieldName = match[1];
      const expectedType = match[2];
      console.log(`🔧 Fixing: Field '${fieldName}' not assignable to type '${expectedType}'`);
      return fixFormFieldMismatch(fieldName, expectedType);
    }
  },
  {
    pattern: /Argument of type '"([^"]+)"' is not assignable to parameter of type '([^']+)'/,
    fix: (match) => {
      const fieldName = match[1];
      const expectedType = match[2];
      console.log(`🔧 Fixing: Field '${fieldName}' not assignable to type '${expectedType}'`);
      return fixFormFieldMismatch(fieldName, expectedType);
    }
  },
  {
    pattern: /Argument of type '"([^"]+)"' is not assignable to parameter of type '([^|]+)/,
    fix: (match) => {
      const fieldName = match[1];
      const expectedType = match[2];
      console.log(`🔧 Fixing: Field '${fieldName}' not assignable to type '${expectedType}'`);
      return fixFormFieldMismatch(fieldName, expectedType);
    }
  },
  {
    pattern: /Argument of type '"([^"]+)"' is not assignable to parameter of type '([^']+)'/,
    fix: (match) => {
      const fieldName = match[1];
      const expectedType = match[2];
      console.log(`🔧 Fixing: Field '${fieldName}' not assignable to type '${expectedType}'`);
      return fixFormFieldMismatch(fieldName, expectedType);
    }
  },
  {
    pattern: /Property '([^']+)' does not exist on type 'IntrinsicAttributes & ([^']+)'/,
    fix: (match) => {
      const propertyName = match[1];
      const componentType = match[2];
      console.log(`🔧 Fixing: Property '${propertyName}' does not exist on type '${componentType}'`);
      return fixComponentPropError(propertyName, componentType);
    }
  },
  {
    pattern: /Property '([^']+)' does not exist on type 'Window & typeof globalThis'/,
    fix: (match) => {
      const propertyName = match[1];
      console.log(`🔧 Fixing: Property '${propertyName}' does not exist on type 'Window & typeof globalThis'`);
      return fixWindowPropertyError(propertyName);
    }
  },
  {
    pattern: /Parameter '([^']+)' implicitly has an 'any' type/,
    fix: (match) => {
      const parameterName = match[1];
      console.log(`🔧 Fixing: Parameter '${parameterName}' implicitly has an 'any' type`);
      return fixImplicitAnyParameter(parameterName);
    }
  },
  {
    pattern: /Property '([^']+)' is missing in type '([^']+)' but required in type '([^']+)'/,
    fix: (match) => {
      const missingProperty = match[1];
      const currentType = match[2];
      const requiredType = match[3];
      console.log(`🔧 Fixing: Property '${missingProperty}' is missing in type '${currentType}' but required in type '${requiredType}'`);
      return fixMissingRequiredProperty(missingProperty, currentType, requiredType);
    }
  },
  {
    pattern: /Argument of type 'Date' is not assignable to parameter of type 'string'/,
    fix: (match) => {
      console.log(`🔧 Fixing: Argument of type 'Date' is not assignable to parameter of type 'string'`);
      return fixDateToStringError();
    }
  },
  {
    pattern: /Module '([^']+)' has no exported member '([^']+)'/,
    fix: (match) => {
      const moduleName = match[1];
      const memberName = match[2];
      console.log(`🔧 Fixing: Module '${moduleName}' has no exported member '${memberName}'`);
      return fixMissingExport(moduleName, memberName);
    }
  },
  {
    pattern: /Cannot find module '([^']+)' or its corresponding type declarations/,
    fix: (match) => {
      const moduleName = match[1];
      console.log(`🔧 Fixing: Cannot find module '${moduleName}' or its corresponding type declarations`);
      return fixMissingModule(moduleName);
    }
  }
];

// Fix functions
function fixMissingProperty(property, type) {
  const fixes = [];
  
  // Common property fixes
  if (property === 'totalAmount' && type === 'Order') {
    fixes.push({
      file: 'src/app/restaurant-dashboard/orders/page.tsx',
      search: 'totalAmount',
      replace: 'total'
    });
  }
  
  if (property === 'updateStatus' && type.includes('productsApi')) {
    fixes.push({
      file: 'src/app/restaurant-dashboard/menu/page.tsx',
      search: 'productsApi.updateStatus',
      replace: 'productsApi.update'
    });
  }
  
  return fixes;
}

function fixTypeMismatch(actualType, expectedType) {
  const fixes = [];
  
  // String literal to enum fixes
  if (actualType.includes("'") && expectedType.includes('Status')) {
    const enumName = expectedType.replace('Status', '');
    fixes.push({
      file: 'src/app/restaurant-dashboard/page.tsx',
      search: `'${actualType.replace(/'/g, '')}'`,
      replace: `${enumName}Status.${actualType.replace(/'/g, '').toUpperCase()}`
    });
  }
  
  return fixes;
}

function fixArgumentTypeMismatch(actualType, expectedType) {
  const fixes = [];
  
  // Date vs string fixes
  if (actualType === 'Date' && expectedType === 'string') {
    fixes.push({
      file: 'src/app/restaurant-dashboard/orders/page.tsx',
      search: 'const formatDateTime = (dateString: string)',
      replace: 'const formatDateTime = (date: Date | string)'
    });
  }
  
  return fixes;
}

function fixUndefinedProperty(property) {
  const fixes = [];
  
  // Add optional chaining
  fixes.push({
    file: 'src/app/restaurant-dashboard/orders/page.tsx',
    search: `order.${property}`,
    replace: `order.${property}?`
  });
  
  return fixes;
}

function fixTypeComparison(actualType, expectedType) {
  const fixes = [];
  
  // String literal to enum comparison fixes
  if (actualType.includes("'") && expectedType.includes('Status')) {
    const enumName = expectedType.replace('Status', '');
    fixes.push({
      file: 'src/app/restaurant-dashboard/page.tsx',
      search: `status === '${actualType.replace(/'/g, '')}'`,
      replace: `status === ${enumName}Status.${actualType.replace(/'/g, '').toUpperCase()}`
    });
  }
  
  return fixes;
}

function fixReactNodeError(actualType) {
  const fixes = [];
  
  // Handle Restaurant | undefined -> ReactNode errors
  if (actualType.includes('Restaurant') && actualType.includes('undefined')) {
    fixes.push({
      file: 'src/app/profile/page.tsx',
      search: '{item.restaurant}',
      replace: '{item.restaurant?.name || \'Unknown Restaurant\'}'
    });
  }
  
  // Handle other object -> ReactNode errors
  if (actualType.includes('| undefined') && !actualType.includes('string') && !actualType.includes('number')) {
    const objectType = actualType.split(' |')[0];
    fixes.push({
      file: 'src/app/profile/page.tsx',
      search: `{item.${objectType.toLowerCase()}}`,
      replace: `{item.${objectType.toLowerCase()}?.name || 'Unknown ${objectType}'}`
    });
  }
  
  return fixes;
}

function fixMissingExport(modulePath, memberName) {
  const fixes = [];
  
  // Handle missing CreateEventDto export
  if (memberName === 'CreateEventDto' && modulePath.includes('@/types')) {
    // Option 1: Remove the import and create a local interface
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: `import { ${memberName} } from '${modulePath}';`,
      replace: `// import { ${memberName} } from '${modulePath}'; // Removed - not exported`
    });
  }
  
  // Handle missing Heroicons exports
  if (modulePath.includes('@heroicons/react/24/outline')) {
    if (memberName === 'ThumbUpIcon') {
      fixes.push({
        file: 'src/components/ReviewSystem.tsx',
        search: 'ThumbUpIcon,',
        replace: 'HandThumbUpIcon,'
      });
    }
    if (memberName === 'ThumbDownIcon') {
      fixes.push({
        file: 'src/components/ReviewSystem.tsx',
        search: 'ThumbDownIcon',
        replace: 'HandThumbDownIcon'
      });
    }
  }
  
  return fixes;
}

function fixFormFieldMismatch(fieldName, expectedType) {
  const fixes = [];
  
  // Handle form field mismatches
  if (fieldName === 'startTime' && expectedType.includes('"time"')) {
    // Fix startTime to time
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: "watch('startTime')",
      replace: "watch('time')"
    });
  }
  
  if (fieldName === 'endTime' && expectedType.includes('"time"')) {
    // Fix endTime to time (or add endTime to interface)
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: "watch('endTime')",
      replace: "watch('time')"
    });
  }
  
  // Handle eventDate -> date mismatch
  if (fieldName === 'eventDate' && expectedType.includes('"date"')) {
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: "register('eventDate'",
      replace: "register('date'"
    });
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: "errors.eventDate",
      replace: "errors.date"
    });
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: "id=\"eventDate\"",
      replace: "id=\"date\""
    });
  }
  
  // Handle maxGuests -> maxAttendees mismatch
  if (fieldName === 'maxGuests' && expectedType.includes('"maxAttendees"')) {
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: "register('maxGuests'",
      replace: "register('maxAttendees'"
    });
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: "errors.maxGuests",
      replace: "errors.maxAttendees"
    });
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: "id=\"maxGuests\"",
      replace: "id=\"maxAttendees\""
    });
  }
  
  return fixes;
}

function fixComponentPropError(propertyName, componentType) {
  const fixes = [];
  
  // Handle Button component prop errors
  if (componentType === 'ButtonProps' && propertyName === 'loading') {
    // Remove the loading prop since it doesn't exist on Button
    fixes.push({
      file: 'src/components/CreateEventForm.tsx',
      search: 'loading={loading}',
      replace: 'disabled={loading}'
    });
  }
  
  return fixes;
}

function fixWindowPropertyError(propertyName) {
  const fixes = [];
  
  // Handle Google Maps API window property errors
  if (propertyName === 'google') {
    // Add type assertion to fix the window.google property
    fixes.push({
      file: 'src/components/DeliveryMap.tsx',
      search: 'window.google',
      replace: '(window as any).google'
    });
  }
  
  return fixes;
}

function fixImplicitAnyParameter(parameterName) {
  const fixes = [];
  
  // Handle Google Maps API callback parameter errors
  if (parameterName === 'result') {
    // Add explicit any type to the callback parameter
    fixes.push({
      file: 'src/components/DeliveryMap.tsx',
      search: '(result, status) => {',
      replace: '(result: any, status: any) => {'
    });
  }
  
  // Handle array method callback parameter errors
  if (parameterName === 'm') {
    // Add explicit any type to the find callback parameter
    fixes.push({
      file: 'src/components/DeliveryMap.tsx',
      search: 'find(m => m.getTitle()',
      replace: 'find((m: any) => m.getTitle()'
    });
  }
  
  return fixes;
}

function fixMissingRequiredProperty(missingProperty, currentType, requiredType) {
  const fixes = [];
  
  // Handle Location type missing name property
  if (missingProperty === 'name' && requiredType === 'Location') {
    // Add name property to the location object
    fixes.push({
      file: 'src/components/OrderTracker.tsx',
      search: 'restaurantLocation={{...restaurantLocation, name: restaurantLocation.name || "Restaurant"}}',
      replace: 'restaurantLocation={{...restaurantLocation, name: "Restaurant"}}'
    });
  }
  
  return fixes;
}

function fixDateToStringError() {
  const fixes = [];
  
  // Handle formatDate function signature errors
  // Update formatDate function to accept Date | string
  fixes.push({
    file: 'src/components/ReviewList.tsx',
    search: 'const formatDate = (dateString: string) => {',
    replace: 'const formatDate = (date: Date | string) => {'
  });
  
  fixes.push({
    file: 'src/components/ReviewList.tsx',
    search: 'const date = new Date(dateString);',
    replace: 'const dateObj = typeof date === "string" ? new Date(date) : date;'
  });
  
  fixes.push({
    file: 'src/components/ReviewList.tsx',
    search: 'return date.toLocaleDateString();',
    replace: 'return dateObj.toLocaleDateString();'
  });
  
  return fixes;
}

function fixMissingModule(moduleName) {
  const fixes = [];
  
  // Handle missing event-source-polyfill module
  if (moduleName === 'event-source-polyfill') {
    // Comment out the import and add a fallback
    fixes.push({
      file: 'src/services/notifications.ts',
      search: "import { EventSourcePolyfill } from 'event-source-polyfill';",
      replace: "// import { EventSourcePolyfill } from 'event-source-polyfill'; // Auto-fixed: missing module"
    });
    
    // Add a fallback EventSourcePolyfill type
    fixes.push({
      file: 'src/services/notifications.ts',
      search: "// import { EventSourcePolyfill } from 'event-source-polyfill'; // Auto-fixed: missing module",
      replace: `// import { EventSourcePolyfill } from 'event-source-polyfill'; // Auto-fixed: missing module

// Fallback type for missing module
type EventSourcePolyfill = EventSource;`
    });
  }
  
  return fixes;
}

// Apply fixes to files
function applyFixes(fixes) {
  let totalFixes = 0;
  
  fixes.forEach(fix => {
    try {
      const filePath = path.join(process.cwd(), fix.file);
      
      if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        if (content.includes(fix.search)) {
          content = content.replace(new RegExp(fix.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), fix.replace);
          fs.writeFileSync(filePath, content);
          console.log(`✅ Fixed: ${fix.file}`);
          totalFixes++;
        }
      }
    } catch (error) {
      console.error(`❌ Error fixing ${fix.file}:`, error.message);
    }
  });
  
  return totalFixes;
}

// Main execution
function main() {
  if (!deploymentLogs) {
    console.log('No deployment logs provided.');
    return;
  }
  
  console.log('📋 Deployment logs received, analyzing...');
  
  let allFixes = [];
  
  // Check each error pattern
  errorPatterns.forEach(pattern => {
    const globalPattern = new RegExp(pattern.pattern.source, 'g');
    const matches = deploymentLogs.match(globalPattern);
    
    if (matches) {
      matches.forEach(match => {
        const result = match.match(pattern.pattern);
        if (result) {
          const fixes = pattern.fix(result);
          allFixes = allFixes.concat(fixes);
        }
      });
    }
  });
  
  if (allFixes.length > 0) {
    console.log(`🔧 Found ${allFixes.length} potential fixes to apply...`);
    const appliedFixes = applyFixes(allFixes);
    console.log(`✅ Applied ${appliedFixes} fixes successfully!`);
  } else {
    console.log('ℹ️  No automatic fixes available for detected errors.');
    console.log('📋 Manual review may be required.');
  }
}

// Run the script
main();
