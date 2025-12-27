const fs = require('fs');
const path = require('path');

function getSize(dir) {
  let size = 0;
  
  if (!fs.existsSync(dir)) {
    console.log(`Directory ${dir} does not exist. Run 'npm run build' first.`);
    return 0;
  }
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      size += getSize(filePath);
    } else {
      size += stat.size;
    }
  });
  
  return size;
}

function formatSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

const outDir = path.join(__dirname, 'out');
if (fs.existsSync(outDir)) {
  const size = getSize(outDir);
  const sizeMB = size / (1024 * 1024);
  
  console.log('\n📦 Build Size Analysis');
  console.log('='.repeat(40));
  console.log(`Total build size: ${formatSize(size)} (${sizeMB.toFixed(2)} MB)`);
  console.log('='.repeat(40));
  
  if (sizeMB > 50) {
    console.warn('⚠️  WARNING: Build size exceeds 50MB - this may cause timeout on Appwrite Sites');
    console.warn('   Consider compressing images and optimizing assets');
  } else if (sizeMB > 20) {
    console.warn('⚠️  Build size is large - consider optimization');
  } else {
    console.log('✅ Build size is acceptable');
  }
  
  // Check for large files
  console.log('\n🔍 Large files (>1MB):');
  function findLargeFiles(dir, baseDir = dir) {
    const files = fs.readdirSync(dir);
    const largeFiles = [];
    
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        largeFiles.push(...findLargeFiles(filePath, baseDir));
      } else if (stat.size > 1024 * 1024) {
        const relativePath = path.relative(baseDir, filePath);
        largeFiles.push({ path: relativePath, size: stat.size });
      }
    });
    
    return largeFiles;
  }
  
  const largeFiles = findLargeFiles(outDir);
  if (largeFiles.length > 0) {
    largeFiles
      .sort((a, b) => b.size - a.size)
      .forEach(file => {
        console.log(`   ${file.path}: ${formatSize(file.size)}`);
      });
  } else {
    console.log('   No large files found');
  }
  
  console.log('');
} else {
  console.log('❌ Build directory not found. Run "npm run build" first.');
  process.exit(1);
}

