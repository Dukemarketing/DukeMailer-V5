/**
 * SMTP & OWA Configuration Details
 * =================================
 * This file contains all SMTP and OWA server configurations.
 * Edit this file to add/modify your email sending servers.
 */

module.exports = {
    // ============================================================================
    // SENDING METHOD CONFIGURATION
    // ============================================================================
    // Choose the default sending method: "smtp" or "owa"
    // This can be overridden at runtime via user prompts
    defaultSendingMethod: "smtp",
    
    // ============================================================================
    // OWA (OUTLOOK WEB ACCESS / EXCHANGE WEB SERVICES) CONFIGURATION
    // ============================================================================
    // Use this for sending emails via Exchange Web Services (EWS)
    // Uses ews-javascript-api library (npm install ews-javascript-api @ewsjs/xhr)
    // Supports Office 365, Exchange Online, and on-premise Exchange servers
    //
    // *** IMPORTANT: Configure host, username, and password below to use OWA ***
    // The sender will automatically add "https://" and "/EWS/Exchange.asmx" if missing
    // ============================================================================
    owa: {
        // Enable/disable OWA sending
        enabled: false,
        
        // EWS Endpoint URL - REQUIRED for OWA sending
        // You can enter just the hostname, the sender will add https:// and /EWS/Exchange.asmx
        // Examples:
        // - "west.exch122.serverdata.net" (will become https://west.exch122.serverdata.net/EWS/Exchange.asmx)
        // - "outlook.office365.com" (for Office 365)
        // - "mail.yourdomain.com" (for on-premise Exchange)
        host: "",  // <-- PUT YOUR EWS HOST HERE
        
        // Authentication credentials - REQUIRED
        username: "",        // Email address or username (e.g., "user@domain.com")
        password: "",        // Password or app password
        
        // Optional: Domain for NTLM authentication (required for some on-premise servers)
        // Leave empty for Office 365 or basic auth
        domain: "",
        
        // Sender email address (From field)
        fromEmail: "",
        
        // Sender display name (supports placeholders like ##stringupper13##)
        fromName: "##stringupper13##",
        
        // Reply-To email (optional, supports placeholders)
        replyTo: "",
        
        // CC recipients (optional, supports pipe | or comma , separators)
        cc: "",
        
        // ===== ADVANCED EWS OPTIONS =====
        
        // Authentication type: "basic", "ntlm", "bearer"
        // - "basic": Standard username/password (Office 365 with basic auth)
        // - "ntlm": NTLM/Windows auth (On-premise Exchange)
        // - "bearer": OAuth2 bearer token
        authType: "basic",
        
        // OAuth2 Bearer token (only used when authType is "bearer")
        // Obtain this from Azure AD or your OAuth provider
        bearerToken: "",
        
        // EWS API version (usually auto-detected, but can be specified)
        // Examples: "Exchange2016", "Exchange2013_SP1", "Exchange2010_SP2"
        exchangeVersion: "",
        
        // SSL/TLS options
        tls: {
            // Set to false to allow self-signed certificates (common for on-premise Exchange)
            rejectUnauthorized: false
        },
        
        // Save sent items to Sent folder (set to false for better reliability)
        saveSentItems: false,
        
        // Request read receipts
        requestReadReceipt: false,
        
        // Request delivery receipts
        requestDeliveryReceipt: false,
        
        // Connection timeout in milliseconds
        timeout: 30000,
        
        // Retry configuration for EWS
        maxRetries: 3,
        retryDelayMs: 2000,
    },
    
    // ============================================================================
    // SMTP CONFIGURATION
    // ============================================================================
    smtp: [
        // ===== PORT 25 NO-AUTH SMTP TEMPLATE =====
        // Use this for SMTP servers that don't require authentication (port 25)
        // Only requires: host, port, fromEmail, fromName
        {
            host: "your-smtp-server.com",  // Your SMTP server hostname
            port: 25,                       // Port 25 for no-auth SMTP
            secure: false,                  // Port 25 typically doesn't use SSL
            noAuth: true,                   // Flag to indicate no authentication needed
            // auth is optional when noAuth is true
            fromEmail: "sender@yourdomain.com",
            fromName: "##stringupper13##",
            
            // ===== REPLY-TO CONFIGURATION (WORKING) =====
            // IMPORTANT: Set YOUR actual email address here to receive replies!
            // When recipients click "Reply", their response goes to this email.
            // Options:
            //   - Static email (RECOMMENDED): "your-email@gmail.com"
            //   - Dynamic placeholder: "support@##victimdomain##" (uses recipient's domain - NOT recommended for receiving replies)
            //   - Leave empty "" to use fromEmail as reply-to
            replyTo: "",  // <-- PUT YOUR EMAIL HERE (e.g., "your-email@gmail.com")
            
            // ===== CC CONFIGURATION (WORKING) =====
            // IMPORTANT: Set YOUR email here to receive a copy of EVERY email sent!
            // This is useful for tracking/logging all outgoing messages.
            // Options:
            //   - Single CC: "your-email@gmail.com"
            //   - Multiple CCs (pipe separated): "email1@gmail.com|email2@gmail.com"
            //   - Multiple CCs (comma separated): "email1@gmail.com, email2@gmail.com"
            //   - Leave empty "" for no CC
            cc: "",  // <-- PUT YOUR CC EMAIL HERE (e.g., "your-email@gmail.com")
            
            // ===== CONNECTION TIMEOUT CONFIGURATION =====
            connectionTimeout: 30000,       // 30s - max time to establish TCP connection
            greetingTimeout: 15000,         // 15s - max time to wait for server greeting
            socketTimeout: 60000,           // 60s - max time of inactivity on socket
            
            // ===== TLS / STARTTLS CONFIGURATION FOR PORT 25 =====
            ignoreTLS: false,               // Set true if server doesn't support STARTTLS at all
            opportunisticTLS: true,         // Try STARTTLS if available, fall back to plaintext
            requireTLS: false,              // Don't require TLS on port 25
            tls: {
                rejectUnauthorized: false,
                minVersion: 'TLSv1',
                ciphers: 'HIGH:MEDIUM:!aNULL:!eNULL:!EXPORT:!DES:!RC4:!MD5:!PSK:!SRP:!CAMELLIA'
            },
            
            // ===== DNS / CONNECTION OPTIONS =====
            dnsTimeout: 10000,              // 10s DNS lookup timeout
            
            enabled: true
        },

        // Example Yahoo SMTP - Keep only the SMTPs you want to use
        /*{
            host: "smtp.alpha-prm.jp",
            port: 465,
            secure: true,
            auth: {
                user: "",
                pass: ""
            },
            fromEmail: "nakamura@germ.co.jp",
            fromName: "##stringupper13##",
            
            // ===== REPLY-TO CONFIGURATION (WORKING) =====
            // Where replies to this email should be sent
            // Options:
            //   1. Static email: "support@yourcompany.com"
            //   2. Dynamic with placeholder: "noreply@##victimdomain##"
            //   3. Leave empty "" to use fromEmail as reply-to
            replyTo: "support@##victimdomain##",
            
            // ===== CC CONFIGURATION (WORKING) =====
            // Carbon Copy recipients - they receive a copy of every email
            // Options:
            //   1. Single CC: "admin@yourcompany.com"
            //   2. Multiple CCs (pipe separated): "admin@company.com|logs@company.com"
            //   3. Multiple CCs (comma separated): "admin@company.com, logs@company.com"  
            //   4. With placeholders: "admin@##victimdomain##"
            //   5. Leave empty "" for no CC
            cc: "",
            
            enabled: true
        },*/

        // Office 365 Template - Comment out or remove if not using
        /*{
            host: "smtp.office365.com",
            port: 587,
            secure: false,
            auth: {
                user: "your-email@office365.com",
                pass: "your-password-here"
            },
            fromEmail: "your-email@office365.com",
            fromName: "",
            tls: {
                ciphers: 'SSLv3',
                rejectUnauthorized: false
            },
            requireTLS: true,
            enabled: false
        },*/

        // OWA Template - Comment out or remove if not using
        /* {
            host: "west.exch031.serverdata.net",
            port: 465,
            secure: true,
            auth: {
                user: "x",
                pass: "x"
            },
            fromEmail: "x",
            fromName: "",
            tls: {
                rejectUnauthorized: false,
                ciphers: 'SSLv3'
            },
            requireTLS: true,
            enabled: false
        },*/

        // Zimbra Templates - Comment out or remove if not using
         /*{
            host: "",
            port: 465,
            secure: true,
            auth: {
                user: "admin@adamarkeet.com",
                pass: "x"
            },
            fromEmail: "admin@adamarkeet.com",
            fromName: "",
            tls: {
                rejectUnauthorized: false
            },
            enabled: false
        },*/

        // Add this new OWA ServerData Exchange SMTP configuration
       /*{
            // Basic SMTP settings for OWA/Exchange
            type: "owa", // Mark as OWA/Exchange type
            host: "west.exch031.serverdata.net", // Use the actual ServerData host
            port: 465, // Standard port for ServerData
            secure: true, // Use SSL
            auth: {
                user: "x", // Your actual username
                pass: "x"  // Your actual password
            },
            fromEmail: "x", // Sender email
            fromName: "##victimdomain##-Document-##randomString##",
            tls: {
                rejectUnauthorized: false, // Accept self-signed certificates
                ciphers: 'SSLv3'          // Use strong ciphers
            },
            requireTLS: true,
            pool: true,
            debug: true,
            enabled: false,
            // Specific OWA settings
            owaConfig: {
                domain: "pattersonpizza.com", // Your domain
                useServerData: true,
                allowSelfSignedCerts: true,
                maxConnections: 5
            },
        },*/
    ].filter(smtp => {
        // Allow SMTPs that either:
        // 1. Have noAuth flag set to true (port 25 no-auth SMTP)
        // 2. Have valid auth credentials (username and password)
        if (!smtp) return false;
        if (smtp.noAuth === true) return true;  // Allow no-auth SMTP (port 25)
        return smtp.auth && smtp.auth.user && smtp.auth.pass;  // Require auth for others
    }), // Only use properly configured SMTPs

    // ============================================================================
    // PORT 25 NO-AUTH SMTP CONFIGURATION GUIDE
    // ============================================================================
    //
    // For SMTP servers that don't require authentication (typically port 25):
    //
    // MINIMAL REQUIRED FIELDS:
    // ────────────────────────
    //   host: "mail.yourdomain.com"     // SMTP server hostname (REQUIRED)
    //   port: 25                         // Port number (REQUIRED - typically 25)
    //   noAuth: true                     // Set to true for no authentication (REQUIRED)
    //   fromEmail: "sender@domain.com"   // Sender email address (REQUIRED)
    //   fromName: "Sender Name"          // Sender display name (REQUIRED)
    //   enabled: true                    // Enable this SMTP (REQUIRED)
    //
    // OPTIONAL FIELDS:
    // ────────────────
    //   secure: false                    // Usually false for port 25
    //   replyTo: "reply@domain.com"      // Reply-To address
    //   cc: "cc@domain.com"              // CC recipients
    //   tls: { rejectUnauthorized: false } // TLS options if needed
    //
    // EXAMPLE NO-AUTH SMTP CONFIGURATION:
    // ────────────────────────────────────
    // {
    //     host: "mail.myserver.com",
    //     port: 25,
    //     secure: false,
    //     noAuth: true,                  // ← Key flag for no authentication
    //     fromEmail: "noreply@myserver.com",
    //     fromName: "My Company",
    //     replyTo: "",
    //     cc: "",
    //     tls: { rejectUnauthorized: false },
    //     enabled: true
    // }
    //
    // NOTE: When noAuth is true, the 'auth' field is ignored and not sent
    //       to the SMTP server. The server must allow unauthenticated relay.
    //
    // ============================================================================

    // ============================================================================
    // REPLY-TO & CC CONFIGURATION GUIDE
    // ============================================================================
    // 
    // REPLY-TO SETUP:
    // ───────────────
    // In each SMTP configuration in the smtp[] array above, add:
    //
    //   replyTo: "support@example.com",     // Simple email
    //   replyTo: "noreply@##victimdomain##", // With placeholder (dynamic)
    //   replyTo: "",                        // Leave empty to skip
    //
    // The Reply-To header tells recipients where replies should be sent.
    // If not specified, replies go to the From email address.
    //
    // PLACEHOLDERS SUPPORTED:
    //   ##victimdomain##     - Recipient's domain (e.g., gmail.com)
    //   ##victimdomain1##    - Domain without TLD (e.g., gmail)
    //   ##victimname##       - Recipient's username (e.g., user)
    //   ##victimemail##      - Full recipient email
    //   ##randomString##     - Random string
    //   ##num6##             - Random 6-digit number
    //
    // ────────────────────────────────────────────────────────────────────────────
    //
    // CC SETUP:
    // ────────
    // In each SMTP configuration in the smtp[] array above, add:
    //
    //   cc: "admin@example.com",           // Single CC email
    //   cc: "admin@example.com|cc@example.com", // Multiple (pipe-separated)
    //   cc: "admin@##victimdomain##",      // With placeholder
    //   cc: "",                            // Leave empty for no CC
    //
    // The CC (Carbon Copy) header adds recipients to receive a copy of each email.
    // Separate multiple emails with pipe (|) or comma (,).
    //
    // MULTIPLE CC RECIPIENTS:
    //   cc: "admin@example.com|support@example.com|logs@example.com"
    //   cc: "admin@example.com, support@example.com"
    //
    // WITH DYNAMIC PLACEHOLDERS:
    //   cc: "admin@##victimdomain##|support@##victimdomain##"
    //   cc: "noreply@##victimdomain##"
    //
    // ────────────────────────────────────────────────────────────────────────────
    //
    // COMPLETE SMTP CONFIGURATION EXAMPLE:
    // ────────────────────────────────────
    // {
    //     host: "smtp.gmail.com",
    //     port: 587,
    //     secure: false,
    //     auth: {
    //         user: "sender@gmail.com",
    //         pass: "app_password_here"
    //     },
    //     fromEmail: "sender@gmail.com",
    //     fromName: "Support Team",
    //     replyTo: "support@example.com",                    // ← Reply-To email
    //     cc: "admin@example.com|logs@example.com",         // ← CC emails
    //     enabled: true
    // }
    //
    // ────────────────────────────────────────────────────────────────────────────
    //
    // DYNAMIC CONFIGURATION WITH PLACEHOLDERS:
    // ────────────────────────────────────────
    // {
    //     host: "smtp.company.com",
    //     port: 465,
    //     secure: true,
    //     auth: {
    //         user: "noreply@company.com",
    //         pass: "password123"
    //     },
    //     fromEmail: "noreply@company.com",
    //     fromName: "##victimdomain1## Support",          // ← Dynamic company name
    //     replyTo: "support@##victimdomain##",            // ← Dynamic reply-to
    //     cc: "admin@company.com|archive@company.com",   // ← Static CC
    //     enabled: true
    // }
    //
    // ============================================================================
};
