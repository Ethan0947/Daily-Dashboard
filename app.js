// Global state (using in-memory variables instead of localStorage due to sandbox restrictions)
let isDarkMode = false;

// Initialize the application
function init() {
  updateDateTime();
  setInterval(updateDateTime, 60000); // Update every minute
  setInterval(checkCurrentTimeBlock, 60000); // Check current time block every minute
  checkCurrentTimeBlock();
  setupDarkModeToggle();
  initializeCollapsibleSections();
}

// Update date and time display
function updateDateTime() {
  const now = new Date();
  
  // Format date
  const dateOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    weekday: 'long'
  };
  const dateStr = now.toLocaleDateString('zh-TW', dateOptions);
  
  // Format time
  const timeStr = now.toLocaleTimeString('zh-TW', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false
  });
  
  document.getElementById('currentDate').textContent = dateStr;
  document.getElementById('currentTime').textContent = timeStr;
}

// Check and highlight current time block
function checkCurrentTimeBlock() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTimeInMinutes = currentHour * 60 + currentMinute;
  
  const timeBlocks = document.querySelectorAll('.time-block');
  
  timeBlocks.forEach(block => {
    const startTime = block.getAttribute('data-start');
    const endTime = block.getAttribute('data-end');
    
    if (startTime && endTime) {
      const [startHour, startMin] = startTime.split(':').map(Number);
      const [endHour, endMin] = endTime.split(':').map(Number);
      
      const startInMinutes = startHour * 60 + startMin;
      const endInMinutes = endHour * 60 + endMin;
      
      if (currentTimeInMinutes >= startInMinutes && currentTimeInMinutes < endInMinutes) {
        block.classList.add('active');
        // Automatically expand the active block
        const header = block.querySelector('.time-block-header');
        const content = block.querySelector('.time-block-content');
        if (header && content) {
          header.classList.remove('collapsed');
          content.classList.remove('collapsed');
        }
      } else {
        block.classList.remove('active');
      }
    }
  });
}

// Toggle collapsible time blocks
function toggleBlock(header) {
  const content = header.nextElementSibling;
  
  if (content) {
    const isCollapsed = content.classList.contains('collapsed');
    
    if (isCollapsed) {
      header.classList.remove('collapsed');
      content.classList.remove('collapsed');
    } else {
      header.classList.add('collapsed');
      content.classList.add('collapsed');
    }
  }
}

// Toggle week card sections
function toggleWeekCard(header) {
  const content = header.nextElementSibling;
  
  if (content) {
    const isCollapsed = content.classList.contains('collapsed');
    
    if (isCollapsed) {
      header.querySelector('.expand-icon').style.transform = 'rotate(0deg)';
      content.classList.remove('collapsed');
    } else {
      header.querySelector('.expand-icon').style.transform = 'rotate(-90deg)';
      content.classList.add('collapsed');
    }
  }
}

// Initialize all sections as expanded by default
function initializeCollapsibleSections() {
  // All time blocks start expanded
  const timeBlockHeaders = document.querySelectorAll('.time-block-header');
  timeBlockHeaders.forEach(header => {
    header.classList.remove('collapsed');
  });
  
  const timeBlockContents = document.querySelectorAll('.time-block-content');
  timeBlockContents.forEach(content => {
    content.classList.remove('collapsed');
  });
  
  // All week cards start expanded
  const weekCardContents = document.querySelectorAll('.week-card-content');
  weekCardContents.forEach(content => {
    content.classList.remove('collapsed');
  });
}

// Setup dark mode toggle
function setupDarkModeToggle() {
  const toggle = document.getElementById('darkModeToggle');
  const icon = toggle.querySelector('.theme-icon');
  
  // Check system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    isDarkMode = true;
    applyDarkMode();
  }
  
  toggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    applyDarkMode();
  });
}

function applyDarkMode() {
  const icon = document.querySelector('.theme-icon');
  
  if (isDarkMode) {
    document.documentElement.setAttribute('data-theme', 'dark');
    icon.textContent = '☀️';
  } else {
    document.documentElement.removeAttribute('data-theme');
    icon.textContent = '🌙';
  }
}

// Listen for system theme changes
if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!document.documentElement.hasAttribute('data-theme')) {
      isDarkMode = e.matches;
      applyDarkMode();
    }
  });
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}