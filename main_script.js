// License Management System - Main Script
// License Key: LIMIT123

(function () {
  'use strict';

  // ==================== LICENSE CONFIGURATION ====================
  const LICENSE_KEY = "LIMIT123";
  const API_BASE_URL = "http://localhost:8000"; // Change this to your server URL
  const CHECK_INTERVAL = 60000; // Check license every 60 seconds
  const DEVICE_ID = generateDeviceId();

  // ==================== LICENSE VERIFICATION ====================
  
  // Generate unique device ID
  function generateDeviceId() {
    let deviceId = localStorage.getItem('device_id');
    if (!deviceId) {
      // Generate device ID based on browser fingerprint
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      ctx.textBaseline = 'top';
      ctx.font = '14px Arial';
      ctx.fillText('Device ID', 2, 2);
      
      const fingerprint = [
        navigator.userAgent,
        navigator.language,
        screen.width + 'x' + screen.height,
        new Date().getTimezoneOffset(),
        canvas.toDataURL(),
        navigator.hardwareConcurrency || 'unknown',
        navigator.deviceMemory || 'unknown'
      ].join('|');
      
      deviceId = btoa(fingerprint).substring(0, 32);
      localStorage.setItem('device_id', deviceId);
    }
    return deviceId;
  }

  // Check license status from server
  async function checkLicense() {
    try {
      // First, activate license if not already activated
      const activateResponse = await fetch(`${API_BASE_URL}/api/licenses/activate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          license_key: LICENSE_KEY,
          device_id: DEVICE_ID,
          device_name: navigator.userAgent.substring(0, 50)
        })
      });

      if (!activateResponse.ok) {
        const errorData = await activateResponse.json();
        
        // If license is blocked or limit exceeded
        if (activateResponse.status === 403) {
          showLicenseError(errorData.detail || "License is blocked or device limit exceeded");
          disableScript();
          return false;
        }
        
        // If license not found
        if (activateResponse.status === 404) {
          showLicenseError("License not found. Please contact support.");
          disableScript();
          return false;
        }
      }

      // Get license details
      const licenseResponse = await fetch(`${API_BASE_URL}/api/licenses`);
      const licenses = await licenseResponse.json();
      
      const license = licenses.find(l => l.license_key === LICENSE_KEY);
      
      if (!license) {
        showLicenseError("License not found. Please contact support.");
        disableScript();
        return false;
      }

      // Check if license is blocked
      if (license.is_blocked) {
        showLicenseError("License has been blocked. Please contact support.");
        disableScript();
        return false;
      }

      // Check if license is active
      if (!license.is_active) {
        showLicenseError("License is not active. Please contact support.");
        disableScript();
        return false;
      }

      // License is valid
      hideLicenseError();
      enableScript();
      return true;

    } catch (error) {
      console.error('License check error:', error);
      // On network error, allow script to continue (offline mode)
      // You can change this behavior if needed
      showLicenseWarning("Unable to verify license. Running in offline mode.");
      return true;
    }
  }

  // Show license error message
  function showLicenseError(message) {
    let errorDiv = document.getElementById('license-error-overlay');
    
    if (!errorDiv) {
      errorDiv = document.createElement('div');
      errorDiv.id = 'license-error-overlay';
      errorDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 99999999;
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
        font-family: Arial, sans-serif;
      `;
      
      const content = document.createElement('div');
      content.style.cssText = `
        text-align: center;
        padding: 40px;
        background: #1a1a1a;
        border-radius: 12px;
        border: 2px solid #ff4444;
        max-width: 500px;
      `;
      
      const icon = document.createElement('div');
      icon.innerHTML = '🔒';
      icon.style.cssText = 'font-size: 48px; margin-bottom: 20px;';
      
      const title = document.createElement('h2');
      title.textContent = 'License Error';
      title.style.cssText = 'color: #ff4444; margin-bottom: 15px;';
      
      const msg = document.createElement('p');
      msg.id = 'license-error-message';
      msg.style.cssText = 'color: #ccc; margin-bottom: 20px; line-height: 1.6;';
      
      const info = document.createElement('div');
      info.style.cssText = 'color: #888; font-size: 12px; margin-top: 20px;';
      info.textContent = `License Key: ${LICENSE_KEY}`;
      
      content.appendChild(icon);
      content.appendChild(title);
      content.appendChild(msg);
      content.appendChild(info);
      errorDiv.appendChild(content);
      document.body.appendChild(errorDiv);
    }
    
    document.getElementById('license-error-message').textContent = message;
    errorDiv.style.display = 'flex';
  }

  // Show license warning (non-blocking)
  function showLicenseWarning(message) {
    let warningDiv = document.getElementById('license-warning');
    
    if (!warningDiv) {
      warningDiv = document.createElement('div');
      warningDiv.id = 'license-warning';
      warningDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #f59e0b;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 99999998;
        font-family: Arial, sans-serif;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 300px;
      `;
      document.body.appendChild(warningDiv);
    }
    
    warningDiv.textContent = message;
    warningDiv.style.display = 'block';
    
    // Auto hide after 5 seconds
    setTimeout(() => {
      warningDiv.style.display = 'none';
    }, 5000);
  }

  // Hide license error
  function hideLicenseError() {
    const errorDiv = document.getElementById('license-error-overlay');
    if (errorDiv) {
      errorDiv.style.display = 'none';
    }
    
    const warningDiv = document.getElementById('license-warning');
    if (warningDiv) {
      warningDiv.style.display = 'none';
    }
  }

  // Disable script functionality
  function disableScript() {
    window.__LICENSE_BLOCKED = true;
    
    // Disable all script functions
    if (window.mainScriptFunctions) {
      Object.keys(window.mainScriptFunctions).forEach(key => {
        window.mainScriptFunctions[key] = function() {
          console.warn('Script disabled due to license block');
        };
      });
    }
    
    // Prevent further execution
    console.error('Script disabled: License is blocked');
  }

  // Enable script functionality
  function enableScript() {
    window.__LICENSE_BLOCKED = false;
    console.log('Script enabled: License is valid');
  }

  // ==================== MAIN SCRIPT FUNCTIONS ====================
  
  // Your main script code goes here
  function initializeMainScript() {
    // Check if license is blocked before running
    if (window.__LICENSE_BLOCKED) {
      console.warn('Main script initialization blocked: License is invalid');
      return;
    }

    console.log('Main script initialized successfully');
    
    // ========== YOUR MAIN SCRIPT CODE STARTS HERE ==========
    
    let panel = null;

    // Helper: Format date as DD/MM/YYYY, HH:mm:ss (24h)
    function formatCustomDate(dateInput) {
      if (!dateInput) return "";
      const d = new Date(dateInput);
      if (isNaN(d)) return "";
      const pad = (n) => (n < 10 ? "0" + n : n);
      return (
        pad(d.getDate()) +
        "/" +
        pad(d.getMonth() + 1) +
        "/" +
        d.getFullYear() +
        ", " +
        pad(d.getHours()) +
        ":" +
        pad(d.getMinutes()) +
        ":" +
        pad(d.getSeconds())
      );
    }

    // MAIN store for all rows
    const transactionsData = [];

    function openPanel() {
      // Check license before opening panel
      if (window.__LICENSE_BLOCKED) {
        showLicenseError("License is blocked. Please contact support.");
        return;
      }

      if (panel && document.body.contains(panel)) return;

      panel = document.createElement("div");
      panel.style.cssText = `
        position: fixed;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 320px;
        padding: 15px 18px;
        background: #151b24;
        border: 1px solid #444;
        border-radius: 12px;
        color: white;
        z-index: 99999999;
        font-family: Arial;
        box-shadow: 0 0 35px rgba(0,0,0,0.5);
      `;

      panel.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-size:18px;">Add Demo Transaction</h3>
          <button id="tx-close" style="background:none; color:white; border:0; font-size:20px; cursor:pointer;">✖</button>
        </div>
        <hr style="border:0; border-bottom:1px solid #333; margin:10px 0 12px 0;">
        <label>Order ID</label>
        <input id="tx-order" maxlength="9" style="width:100%; padding:7px; margin-bottom:10px; border-radius:6px; background:#1e2633; border:1px solid #333; color:white;">
        <label>Date & Time</label>
        <input id="tx-date" type="datetime-local" step="1" style="width:100%; padding:7px; margin-bottom:10px; border-radius:6px; background:#1e2633; border:1px solid #333; color:white;">
        <label>Status</label>
        <select id="tx-status" style="width:100%; padding:7px; margin-bottom:10px; border-radius:6px; background:#1e2633; border:1px solid #333; color:white;">
          <option value="Successed">Successed</option>
          <option value="Failed">Failed</option>
          <option value="Pending">Pending</option>
        </select>
        <label>Transaction Type</label>
        <select id="tx-type" style="width:100%; padding:7px; margin-bottom:10px; border-radius:6px; background:#1e2633; border:1px solid #333; color:white;">
          <option value="Deposit">Deposit</option>
          <option value="Payout">Payout</option>
        </select>
        <label>Payment Method</label>
        <select id="tx-method" style="width:100%; padding:7px; margin-bottom:10px; border-radius:6px; background:#1e2633; border:1px solid #333; color:white;">
          <option>Bkash (P2C)</option>
          <option>Nagad (P2C)</option>
          <option>Rocket</option>
          <option selected>Binance Pay</option>
        </select>
        <label>Amount</label>
        <input id="tx-amount" style="width:100%; padding:7px; margin-bottom:14px; border-radius:6px; background:#1e2633; border:1px solid #333; color:white;" placeholder="+$100.00">
        <button id="tx-add-btn" style="width:100%; padding:9px; background:#28a745; border:0; color:white; cursor:pointer; border-radius:6px; font-size:16px;">
          Add Transaction
        </button>
      `;

      document.body.appendChild(panel);

      document.getElementById("tx-close").onclick = () => {
        if (panel) panel.remove();
      };

      // Amount format
      function formatAmount(type, value) {
        let clean = value.replace(/[^\d.]/g, "");
        let num = parseFloat(clean);
        if (isNaN(num)) return "";
        return type === "Payout" ? "-$" + num.toFixed(2) : "+$" + num.toFixed(2);
      }

      document.getElementById("tx-amount").addEventListener("blur", function () {
        let type = document.getElementById("tx-type").value;
        let formatted = formatAmount(type, this.value);
        if (formatted) this.value = formatted;
      });

      document.getElementById("tx-type").addEventListener("change", function () {
        let amountInput = document.getElementById("tx-amount");
        let formatted = formatAmount(this.value, amountInput.value);
        if (formatted) amountInput.value = formatted;
      });

      function createRow(data) {
        const container = document.createElement("div");
        const row = document.createElement("div");
        row.className = "---react-ui-TransactionsScreenItem-styles-module__transactions-item--imQKR";

        let statusIcon = "";
        let statusTextClass = "";
        let amountColorClass = "";

        if (data.status === "Successed") {
          statusIcon = "---react-ui-TransactionsScreenItem-styles-module__success--AbCde";
          statusTextClass = "deposit-success-green";
          amountColorClass = (data.type === "Deposit") ? "deposit-success-green" : "failed-ui-red";
        } else if (data.status === "Failed") {
          statusIcon = "---react-ui-TransactionsScreenItem-styles-module__danger--YdX2Q";
          statusTextClass = "failed-ui-red";
          amountColorClass = "failed-ui-red";
        } else {
          statusIcon = "---react-ui-TransactionsScreenItem-styles-module__pending--PqLm9";
          statusTextClass = "failed-ui-red";
          amountColorClass = "failed-ui-red";
        }

        row.innerHTML = `
          <style>
            .deposit-success-green { color:#00cc57 !important; font-weight:bold; }
            .failed-ui-red { color:#ff6251 !important; font-weight:bold; }
            .pending-ui-yellow { color:#f0c14b !important; font-weight:bold; }
          </style>
          <div class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__id--Ttk2j">${data.order}</div>
          <div class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__date--n6Gnu">${data.date}</div>
          <div class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__status--iqTzO">
            <div class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__status-block--srWT8">
              <div class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__status-icon--iGg0J ${statusIcon}">
                <svg class="icon-close-tiny">
                  <use xlink:href="/profile/images/spritemap.svg#icon-close-tiny"></use>
                </svg>
              </div>
              <span class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__status-text--JmjRX ${statusTextClass}">
                ${data.status !== "Pending" ? data.status : ""}
              </span>
            </div>
          </div>
          <div class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__type--yRiVa">${data.type}</div>
          <div class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__method--oY8r8">${data.method}</div>
          <b class="---react-ui-TransactionsScreenItem-styles-module__transactions-item__amount--v9Gal ${amountColorClass}">
            ${data.amount}
          </b>
        `;

        container.appendChild(row);

        // Pending block
        if (data.status === "Pending") {
          const flexContainer = document.createElement("div");
          flexContainer.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
            margin-top: -8px;
            margin-bottom: 0px;
            margin-left: 8px;
          `;

          const mainFlex = document.createElement("div");
          mainFlex.style.cssText = `
            display: flex;
            flex-direction: row;
            align-items: flex-start;
            justify-content: flex-start;
            gap: 14px;
          `;

          const waitDiv = document.createElement("div");
          waitDiv.style.cssText = `
            font-size: 13px;
            font-weight: bold;
            color: #fff;
          `;
          waitDiv.textContent = "Waiting confirmation";

          const cancelBtn = document.createElement("button");
          cancelBtn.textContent = "Cancel";
          cancelBtn.style.cssText = `
            background: #343946;
            border: none;
            color: white;
            padding: 4px 16px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 15px;
            font-weight: normal;
          `;

          mainFlex.appendChild(waitDiv);
          mainFlex.appendChild(cancelBtn);

          const notifBlock = document.createElement("div");
          notifBlock.style.cssText = `
            background: #636a7a78;
            padding: 7px 10px 7px 10px;
            border-radius: 8px;
            color: #c6c7ca;
            font-size: 13px;
            line-height: 1.5;
            margin-top: 8px;
            width: 220px;
            text-align: left;
          `;
          notifBlock.textContent = `Please note that payments with this method could take up to 24 hours to get processed. If it's not on your balance by that time - please submit a support ticket. The status may appear as "Failed" until the funds are actually received on our side.`;

          flexContainer.appendChild(mainFlex);
          flexContainer.appendChild(notifBlock);
          container.appendChild(flexContainer);
        }

        return container;
      }

      // Transaction list build (with header only ONCE)
      function getOrCreateTransactionList() {
        let list = document.querySelector(".transactions-list");
        if (!list) {
          list = document.createElement("div");
          list.className = "transactions-list";

          // Header row top, ONLY ONE
          const header = document.createElement("div");
          header.className = "transactions-header";
          header.style = `
            display:flex;
            justify-content:space-between;
            padding:3px 0 7px 0;
            color:#999;font-size:13px;
            font-weight:bold;
            border-bottom:1px solid #222;
            margin-bottom:3px;
          `;
          header.innerHTML = `
            <span style="width:50%;">Order</span>
            <span style="width:50%;text-align:right;">Amount</span>
          `;
          list.appendChild(header);

          let parent = document.querySelector(".transactions-list-parent") || document.body;
          parent.appendChild(list);
        }

        // Remove and hide any header except index 0
        Array.from(list.children).forEach((el, idx) => {
          if (el.classList && el.classList.contains('transactions-header') && idx > 0) {
            el.style.display = 'none';
          }
        });

        return list;
      }

      // Render all transactions: Pending(s) first (under header), then others
      function renderTransactions() {
        const list = getOrCreateTransactionList();

        // Remove everything except header
        while (list.children.length > 1) {
          list.removeChild(list.lastChild);
        }

        // Split pending and other
        const pendings = [];
        const others = [];

        for (let tx of transactionsData) {
          if (tx.status === "Pending") {
            pendings.push(tx);
          } else {
            others.push(tx);
          }
        }

        // Insert pending(s) (most recent first)
        pendings.slice().reverse().forEach(tx => {
          list.appendChild(createRow(tx));
        });

        // Then insert other(s) (most recent first)
        others.slice().reverse().forEach(tx => {
          list.appendChild(createRow(tx));
        });
      }

      document.getElementById("tx-add-btn").onclick = function () {
        // Check license before adding transaction
        if (window.__LICENSE_BLOCKED) {
          showLicenseError("License is blocked. Cannot add transaction.");
          return;
        }

        const order = document.getElementById("tx-order").value.trim();
        if (order.length !== 9 || isNaN(order)) return alert("Order ID must be 9 digits!");

        const dateInput = document.getElementById("tx-date").value;
        const formattedDate = formatCustomDate(dateInput);
        const type = document.getElementById("tx-type").value;
        const amountRaw = document.getElementById("tx-amount").value;
        const amountFormatted = formatAmount(type, amountRaw);

        const data = {
          order: order,
          date: formattedDate,
          status: document.getElementById("tx-status").value,
          type: type,
          method: document.getElementById("tx-method").value,
          amount: amountFormatted
        };

        transactionsData.push(data);
        renderTransactions();
        alert("✔ Demo Transaction Added!");
      };

      // Initial rendering if panel opened after transactions exist
      renderTransactions();
    }

    // Keyboard shortcut: Ctrl+S
    document.addEventListener("keydown", function (e) {
      if (window.__LICENSE_BLOCKED) return;
      
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") && !(e.altKey || e.shiftKey)) {
        e.preventDefault();
        openPanel();
      }
    });

    // Triple click to open
    let lastClickTime = 0;
    let clickCount = 0;
    const TRIPLE_CLICK_INTERVAL = 600;

    document.addEventListener("click", function () {
      if (window.__LICENSE_BLOCKED) return;
      
      const now = Date.now();
      if (now - lastClickTime < TRIPLE_CLICK_INTERVAL) {
        clickCount++;
        if (clickCount === 3) {
          openPanel();
          clickCount = 0;
          lastClickTime = 0;
        }
      } else {
        clickCount = 1;
        lastClickTime = now;
      }
    });

    // ========== YOUR MAIN SCRIPT CODE ENDS HERE ==========
  }

  // ==================== INITIALIZATION ====================
  
  // Initialize license check on page load
  async function init() {
    console.log('Initializing license verification...');
    
    // Initial license check
    const isValid = await checkLicense();
    
    if (isValid) {
      // Initialize main script if license is valid
      initializeMainScript();
      
      // Periodic license check
      setInterval(async () => {
        await checkLicense();
      }, CHECK_INTERVAL);
    } else {
      // License invalid, script will not run
      console.error('License verification failed. Script disabled.');
    }
  }

  // Start initialization when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

