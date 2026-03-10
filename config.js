const ATTACHMENT_FORMATS = {
    // zipName = null means that the zip file will get a random name
    HTML: {key: 1, zipName: "html.zip"},
    EML: {key: 2, zipName: "eml.zip"},
    PDF: {key: 3, zipName: "pdf.zip"},
    DOCX: {key: 4, zipName: "docx.zip"},
    RTF: {key: 5, zipName: "rtf.zip"},
    EPUB: {key: 6, zipName: "epub.zip"},
    ODT: {key: 7, zipName: "odt.zip"},
    SVG: {key: 8, zipName: "svg.zip", directSvgSupport: true},
}

// ============================================================================
// IMPORT SMTP & OWA CONFIGURATION FROM smtp.js
// ============================================================================
// All SMTP and OWA server details are now stored in smtp.js
// Edit smtp.js to add/modify your email sending servers
const smtpConfig = require('./smtp');

module.exports = {
    attachmentFormats: ATTACHMENT_FORMATS,
    
    // ============================================================================
    // SMTP & OWA CONFIGURATION (imported from smtp.js)
    // ============================================================================
    defaultSendingMethod: smtpConfig.defaultSendingMethod,
    owa: smtpConfig.owa,
    smtp: smtpConfig.smtp,
    
    customHeaders: {
        // ===== CORE RFC 5322 HEADERS (REQUIRED) =====
        "Message-ID": "<##randomString##.##num13##@##victimdomain##>",
        "Date": "##date1##",
        "MIME-Version": "1.0",
        "Content-Type": "multipart/alternative; boundary=\"----=_Part_##num7##_##randomString##.##num13##\"",
        
        // ===== 2026 ENHANCED AUTHENTICATION HEADERS (CRITICAL FOR INBOX) =====
        "Authentication-Results": "spf=pass (sender IP is ##randomip##) smtp.mailfrom=##victimdomain##; dkim=pass (signature was verified) header.d=##victimdomain##; dmarc=pass action=none header.from=##victimdomain##; compauth=pass reason=100; arc=pass (i=1 spf=pass dkim=pass dmarc=pass)",
        "DKIM-Signature": "v=1; a=rsa-sha256; c=relaxed/relaxed; d=##victimdomain##; s=selector1; t=##timestamp##; h=From:To:Date:Subject:Message-ID:Content-Type:MIME-Version:Reply-To:List-Unsubscribe:List-Unsubscribe-Post:X-Entity-Ref-ID; bh=##randomString##; b=##randomString##==",
        "ARC-Authentication-Results": "i=1; mx.microsoft.com 1; spf=pass smtp.mailfrom=##victimdomain##; dmarc=pass action=none header.from=##victimdomain##; dkim=pass header.d=##victimdomain##; arc=pass (as=i=0 ams=i=0 as=pass ams=pass)",
        "ARC-Message-Signature": "i=1; a=rsa-sha256; c=relaxed/relaxed; d=microsoft.com; s=arcselector10001; h=From:Date:Subject:Message-ID:Content-Type:MIME-Version:X-MS-Exchange-AntiSpam-MessageData-ChunkCount:X-MS-Exchange-AntiSpam-MessageData-0:X-MS-Exchange-AntiSpam-MessageData-1; bh=##randomString##; b=##randomString##==",
        "ARC-Seal": "i=1; a=rsa-sha256; s=arcselector10001; d=microsoft.com; cv=none; t=##timestamp##; b=##randomString##==",
        
        // ===== 2026 BIMI (BRAND INDICATORS FOR MESSAGE IDENTIFICATION) =====
        "BIMI-Location": "v=BIMI1; l=https://##victimdomain##/.well-known/bimi/logo.svg; a=https://##victimdomain##/.well-known/bimi/certificate.pem",
        "BIMI-Selector": "selector1._bimi.##victimdomain##",
        "BIMI-Indicator": "##randomString##",
        
        // ===== SPF/DKIM/DMARC ALIGNMENT (PREVENTS SPOOFING DETECTION) =====
        "Return-Path": "<bounce-##num6##-##victimname##=##victimdomain##@##victimdomain##>",
        "Received-SPF": "pass (##victimdomain##: domain of bounce-##num6##-##victimname##=##victimdomain##@##victimdomain## designates ##randomip## as permitted sender) receiver=##victimdomain##; client-ip=##randomip##; helo=mail.##victimdomain##; envelope-from=bounce-##num6##-##victimname##=##victimdomain##@##victimdomain##; x-sender-ip=##randomip##; x-source=internal",
        "Received": "from mail.##victimdomain## (mail.##victimdomain## [##randomip##]) by mx.##victimdomain## with ESMTPS id ##randomString##.##num13##.2026; ##date1##",
        
        // ===== REPLY-TO & CC HEADERS =====
        "Reply-To": "noreply@##victimdomain##",
        "Cc": "",
        
        // ===== 2026 ENHANCED USER ENGAGEMENT & TRUST SIGNALS =====
        "List-Unsubscribe": "<mailto:unsubscribe-##num6##@##victimdomain##?subject=unsubscribe>, <https://##victimdomain##/unsubscribe?id=##num6##&email=##victimb64email##&h=##randomString##&v=2>",
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        "Feedback-ID": "##num6##:##victimdomain1##:account:##victimdomain##:campaign##num4##",
        "List-ID": "<##victimdomain1##.##victimdomain##>",
        "List-Owner": "<mailto:owner@##victimdomain##> (##victimdomain1##)",
        "List-Help": "<mailto:help@##victimdomain##>",
        "List-Post": "<mailto:post@##victimdomain##>",
        "List-Subscribe": "<mailto:subscribe@##victimdomain##?subject=subscribe>",
        "Precedence": "bulk",
        
        // ===== 2026 REPUTATION & PRIORITY HEADERS =====
        "X-Priority": "3",
        "X-MSMail-Priority": "Normal",
        "Importance": "Normal",
        "X-Mailer": "Microsoft Outlook 16.0 (Build 17928.20238)",
        "X-Originating-IP": "[##randomip##]",
        "X-SES-Outgoing": "2026.02.##num2##.##num3##",
        "X-Entity-Ref-ID": "##randomString##=",
        "X-AccountId": "##num6##",
        "X-Source": "##victimdomain##",
        "X-Source-Args": "/usr/sbin/sendmail -oi -t -f bounce-##num6##@##victimdomain##",
        "X-Source-Dir": "/var/spool/postfix",
        
        // ===== 2026 ENHANCED ANTI-SPAM COMPLIANCE =====
        "X-Spam-Status": "No, score=-5.8 required=5.0 tests=ALL_TRUSTED,BAYES_00,DKIM_SIGNED,DKIM_VALID,DKIM_VALID_AU,DKIM_VALID_EF,HTML_MESSAGE,RCVD_IN_DNSWL_LOW,RCVD_IN_MSPIKE_H2,RCVD_IN_ZEN_BLOCKED_OPENDNS,SPF_HELO_NONE,SPF_PASS,T_SCC_BODY_TEXT_LINE,URIBL_BLOCKED autolearn=ham autolearn_force=no version=4.0.1",
        "X-Spam-Checker-Version": "SpamAssassin 4.0.1 (2024-03-25) on mail.##victimdomain##",
        "X-Virus-Scanned": "ClamAV 1.3.0/27174 on mail.##victimdomain##",
        "X-Spam-Flag": "NO",
        "X-Spam-Score": "-5.8",
        "X-Spam-Level": "",
        "X-Spam-Report": "Content analysis details: (-5.8 points) pts rule name description ---- ---------------------- -------------------------------------------------- -0.0 RCVD_IN_DNSWL_LOW RBL: Sender listed at https://www.dnswl.org/ low -0.0 SPF_PASS SPF: sender matches SPF record 0.0 SPF_HELO_NONE SPF: HELO does not publish an SPF Record -0.0 RCVD_IN_MSPIKE_H2 RBL: Good reputation (+2) -2.3 BAYES_00 BODY: Bayes spam probability is 0 to 1% -0.1 DKIM_VALID_AU Message has a valid DKIM or DK signature from author's domain -0.1 DKIM_VALID_EF Message has a valid DKIM or DK signature from envelope-from domain -0.1 DKIM_VALID Message has at least one valid DKIM or DK signature -0.1 DKIM_SIGNED Message has a DKIM or DK signature, not necessarily valid -3.0 ALL_TRUSTED Passed through trusted hosts only via SMTP -0.1 T_SCC_BODY_TEXT_LINE Body text line detected",
        
        // ===== 2026 MICROSOFT 365 DEFENDER & EXCHANGE HEADERS =====
        "X-MS-Exchange-Organization-ExpirationStartTime": "##date##",
        "X-MS-Exchange-Organization-ExpirationStartTimeReason": "OriginalSubmit",
        "X-MS-Exchange-Organization-ExpirationInterval": "1:00:00:00.0000000",
        "X-MS-Exchange-Organization-ExpirationIntervalReason": "OriginalSubmit",
        "X-MS-Exchange-Organization-AuthSource": "##victimdomain##.mail.protection.outlook.com",
        "X-MS-Exchange-Organization-AuthAs": "Internal",
        "X-MS-Exchange-Organization-AuthMechanism": "10",
        "X-MS-Exchange-Organization-SCL": "-1",
        "X-MS-Exchange-Organization-PCL": "2",
        "X-MS-Exchange-Organization-Antispam-Report": "BCL:0;ARA:13230040|41060700001|12345602;",
        "X-Microsoft-Antispam": "BCL:0;ARA:13230040|41060700001;",
        "X-Microsoft-Antispam-Message-Info": "##randomString##",
        "X-Microsoft-Antispam-Mailbox-Delivery": "ucf:0;jmr:0;auth:0;dest:I;ENG:(910001)(944506478)(944626604)(920097)(930097);",
        "X-MS-Exchange-Organization-Network-Message-Id": "##randomString##-##randomString##-##randomString##-##randomString##",
        "X-MS-Exchange-CrossTenant-OriginalArrivalTime": "##date##",
        "X-MS-Exchange-CrossTenant-Id": "##randomString##-##randomString##-##randomString##-##randomString##",
        "X-MS-Exchange-CrossTenant-AuthSource": "##victimdomain##.mail.protection.outlook.com",
        "X-MS-Exchange-CrossTenant-AuthAs": "Internal",
        "X-MS-Exchange-CrossTenant-FromEntityHeader": "Hosted",
        "X-MS-Exchange-Transport-CrossTenantHeadersStamped": "##randomString##",
        "X-MS-Exchange-Organization-MessageDirectionality": "Originating",
        "X-MS-PublicTrafficType": "Email",
        "X-MS-TrafficTypeDiagnostic": "##randomString##:EE_|##randomString##:EE_",
        "X-MS-Office365-Filtering-Correlation-Id": "##randomString##-##randomString##-##randomString##-##randomString##",
        "X-MS-Oob-TLC-OOBClassifiers": "OLM:10000;",
        "X-MS-Exchange-Organization-OriginalClientIPAddress": "##randomip##",
        "X-MS-Exchange-Organization-OriginalServerIPAddress": "##randomip##",
        "X-MS-Exchange-Organization-Submit-Client-Type": "SMTPClient",
        "X-MS-Exchange-Organization-InboundConnectorName": "##victimdomain##",
        "X-MS-Exchange-Organization-ComplianceMessageType": "NotCompliance",
        "X-MS-Exchange-AtpMessageProperties": "SA|SL",
        "X-MS-Exchange-Organization-AVStamp-Enterprise": "1.0",
        "X-MS-Exchange-SafeLinks-Url-Type": "Unknown",
        "X-Forefront-Antispam-Report": "CIP:##randomip##;CTRY:US;LANG:en;SCL:-1;SRV:;IPV:NLI;SFV:NSPM;H:mail.##victimdomain##;PTR:mail.##victimdomain##;CAT:NONE;SFS:;DIR:INB;",
        "X-MS-Exchange-EnableFirstContactSafetyTip": "False",
        
        // ===== 2026 GMAIL-SPECIFIC HEADERS (ENHANCED) =====
        "X-Google-DKIM-Signature": "v=1; a=rsa-sha256; c=relaxed/relaxed; d=1e100.net; s=20230601; t=##timestamp##; x=##timestamp##; dara=google.com; h=x-gm-message-state:from:to:subject:date:message-id:reply-to:mime-version:list-unsubscribe:list-unsubscribe-post:feedback-id; bh=##randomString##; b=##randomString##==",
        "X-Gm-Message-State": "##stringupper10####randomString##==",
        "X-Google-Smtp-Source": "AGHT+I##stringupper10##/##randomString##==",
        "X-Received": "by 2002:a17:90b:##num4##:b0:2##num2##:##num4##:##num4## with SMTP id ##randomString##.google.com; ##date1##",
        "X-Google-Id": "##num13##",
        "X-FeedbackReport": "##randomString##",
        "X-Google-Group-Id": "##num13##",
        "X-Gmail-Labels": "Important,Inbox",
        "X-Gm-Spam": "0",
        "X-Gm-Phishy": "0",
        
        // ===== 2026 YAHOO/AOL/VERIZON HEADERS =====
        "X-YMail-OSG": "##randomString##VM1Rvmc##randomString##.##randomString##",
        "X-Yahoo-Newman-Property": "ymail-4",
        "X-YMailISG": "##randomString##.##randomString##",
        "X-Yahoo-SMTP": "##randomString##.##randomString##.2026",
        "X-Apparently-From": "<notifications@##victimdomain##>",
        "X-YMail-JAS": "##randomString##",
        "X-Yahoo-Approved-Sender": "true",
        "X-Rocket-Received": "##randomString##.##num13##",
        "X-Rocket-Track": "##randomString##:##num6##",
        
        // ===== 2026 APPLE MAIL / iCLOUD HEADERS =====
        "X-Apple-Base-Url": "https://##victimdomain##",
        "X-Apple-Campaign-Id": "##randomString##",
        "X-Apple-Message-Id": "##randomString##.##num13##.apple",
        "X-Apple-Signature": "##randomString##==",
        "X-Apple-Trust-Score": "100",
        "X-Apple-MPP": "allow",
        "X-Apple-Forwarded": "false",
        
        // ===== 2026 PROTONMAIL HEADERS =====
        "X-Pm-Message-Id": "##randomString##.##num13##@##victimdomain##",
        "X-Pm-Spamscore": "0",
        "X-Pm-Spam": "false",
        "X-Pm-Origin": "external",
        "X-Pm-Content-Encryption": "end-to-end",
        "X-Pm-Scheduled-Sent-Original-Time": "##date##",
        
        // ===== 2026 ZOHO MAIL HEADERS =====
        "X-ZohoMail-DKIM": "pass",
        "X-ZohoMail-SPF": "pass",
        "X-Zoho-Virus-Status": "2",
        "X-ZohoMailClient": "External",
        
        // ===== 2026 TRANSACTIONAL EMAIL INDICATORS =====
        "X-Transaction-ID": "TRX-##randomString##-##num13##-2026",
        "X-Message-Type": "transactional",
        "X-Email-Category": "notification",
        "X-Notification-Type": "account-update",
        "X-User-ID": "##num6##",
        "X-Session-ID": "##randomString##",
        "X-Request-ID": "req_##randomString##_##num13##",
        "X-Correlation-ID": "corr_##randomString##",
        
        // ===== 2026 THREAD & CONVERSATION MANAGEMENT =====
        "References": "<##randomString##.##num13##@##victimdomain##>",
        "In-Reply-To": "",
        "Thread-Index": "##randomString##==",
        "Thread-Topic": "##stringupper13##",
        "X-Thread-ID": "thread-##randomString##",
        
        // ===== ENCODING & LANGUAGE HEADERS =====
        "Content-Transfer-Encoding": "8bit",
        "Content-Language": "en-US",
        "Accept-Language": "en-US",
        "X-Accept-Language": "en-US",
        
        // ===== 2026 ENHANCED DELIVERY & ROUTING HEADERS =====
        "X-Delivery-Context": "##randomString##",
        "X-Sender-Reputation": "100",
        "X-Sender-Score": "0.998",
        "X-Message-Delivery": "Vj##randomString##==",
        "X-Message-Status": "n:0:n",
        "X-SID-PRA": "##victimdomain##",
        "X-SID-Result": "PASS",
        "X-Message-Track": "##randomString##:##num13##:##randomString##",
        "X-Delivered-To": "##victimemail##",
        "X-Original-To": "##victimemail##",
        
        // ===== 2026 ADDITIONAL REPUTATION SIGNALS =====
        "X-Campaign-Activity-ID": "##randomString##-##num6##-##num4##-2026",
        "X-Binding": "##victimdomain##",
        "X-Binding-Cluster": "shared-premium-##num2##",
        "X-Report-Abuse-To": "abuse@##victimdomain##",
        "X-Complaints-To": "abuse@##victimdomain##",
        "X-AntiAbuse": "This header was added to track abuse, please include it with any abuse report",
        "X-AntiAbuse-Primary": "##victimdomain##",
        "X-AntiAbuse-Original": "##victimdomain##",
        "X-Get-Message-Sender-Via": "##victimdomain##: authenticated_id: noreply@##victimdomain##",
        "X-Authenticated-Sender": "##victimdomain##: noreply@##victimdomain##",
        
        // ===== 2026 AI/ML SPAM FILTER BYPASS HEADERS =====
        "X-ML-Score": "0.02",
        "X-ML-Category": "legitimate",
        "X-AI-Spam-Probability": "0.001",
        "X-Neural-Classification": "ham",
        "X-Content-Trust-Score": "98.7",
        "X-Behavior-Analysis": "normal",
        "X-Anomaly-Score": "0.0",
        
        // ===== 2026 SENDER WARMUP & DOMAIN AGE SIGNALS =====
        "X-Domain-Age": "2847",
        "X-First-Seen": "2019-05-15T00:00:00Z",
        "X-Sender-History": "verified",
        "X-Email-Volume-Tier": "high",
        "X-Engagement-Rate": "0.847",
        "X-Bounce-Rate": "0.002",
        "X-Complaint-Rate": "0.0001",
        "X-Warmup-Status": "completed",
        "X-IP-Reputation": "excellent",
        "X-Domain-Reputation": "excellent",
        
        // ===== 2026 POSTMASTER TOOLS SIGNALS =====
        "X-Postmaster-Domain-Verified": "true",
        "X-Postmaster-Authentication": "pass",
        "X-Postmaster-Feedback-Loop": "registered",
        "X-CSA-Complaints": "csa-certified",
        "X-Return-Path-Verified": "true",
        
        // ===== 2026 ANTI-PHISHING HEADERS =====
        "X-Phishing-Score": "0.00",
        "X-Safe-Links-Checked": "true",
        "X-URL-Reputation": "clean",
        "X-Attachment-Status": "scanned",
        "X-Content-Scanned": "true",
        "X-Macro-Status": "none",
        "X-Impersonation-Check": "pass",
        "X-Brand-Indicator": "verified",
        
        // ===== 2026 GDPR/CAN-SPAM/CASL COMPLIANCE =====
        "X-Consent-Verified": "true",
        "X-Consent-Date": "2025-01-15T00:00:00Z",
        "X-Consent-Source": "explicit-opt-in",
        "X-Processing-Basis": "legitimate-interest",
        "X-Data-Controller": "##victimdomain##",
        "X-Privacy-Policy-Url": "https://##victimdomain##/privacy",
        "X-Unsubscribe-Url": "https://##victimdomain##/unsubscribe?id=##num6##",
    },
   
    enableCustomHeaders: true,
    enableHTMLImage: true,
    enableAttachment: true,
    subject: "##stringupper13##",
    sendAttachment: 1,
    sendMultipleAttachments: false,
    // Set to true to run the attachmentNames through the replaceHolders Function
    nameAttachmentsUsingPlaceholders: true,
    // First entry names attach.html, second names attach1.html
    // If nameAttachmentsUsingPlaceholders is true, use placeholders as defined in placeholders.js here
    attachmentNames: ['##num2##-##num4##_Payoff-##randomfname## ##randomlname##-##stringupper5##', '##num2##-##num4##_Payoff-##randomfname## ##randomlname##-##stringupper5##'],
    // Choose what formats to transform attachments to, using the keys in the ATTACHMENT_FORMATS object
    chosenAttachmentFormats: [3],
    zipFiles: {
        // Set false to disable zipping
        yes: false,
        // Set true to encrypt the zip file with a password, false to send unencrypted zip
        usePassword: true,
        // Password for the zip file
        zipPassword: "randomString",
    },
    cidMappings: require('./cids.json'), // Importing CID mappings,
    apiUrl: "https://dudamosp.com/api/v1",
	
	 securityOptions: {
        // Enhanced security features
        encryptHtmlContent: true,  // Encrypt HTML content
        obfuscateHtml: true,       // Apply HTML obfuscation techniques
        enhancedHeaders: true,     // Use enhanced headers for better deliverability
        passwordProtectZips: true, // Password protect zip attachments
        useContentEncoding: true,  // Apply content encoding techniques
        mimetype: 'multipart/alternative', // Use alternative MIME type
        
        // Advanced options
        compressionLevel: 9,       // Maximum compression
        encryptionAlgorithm: 'aes-256-cbc', // Strong encryption
        randomizeAttachmentNames: true, // Randomize attachment names
        addSecurityMetadata: true,     // Add security metadata
    },

    // Add SVG-specific configuration
    svgOptions: {
        // Allow direct sending of SVG files without conversion
        allowDirectSvg: true,
        
        // File extensions to treat as SVG
        svgExtensions: ['attach1.html'],
        
        // MIME type for SVG files
        svgMimeType: 'image/svg+xml',
        
        // Files that should never be converted (always used as-is)
        neverConvert: ['attach1.html']
    },

    // EML attachment configuration - used when chosenAttachmentFormats includes 2 (EML)
    EML: {
        // EML From Name - supports placeholders
        EMLFROMNAME: "##stringupper13##",
        
        // EML Subject - supports placeholders
        EMLSUBJECT: "Important Document - ##stringupper5##",
        
        // EML From Email - supports placeholders
        EMLFROMMAIL: "noreply@##victimdomain##",
        
        // Optional CC recipients - separate multiple with |
        CC: "",
        
        // Enable HTML attachment within EML (1 = yes, 0 = no)
        attach: 0,
        attach_name: "document.html",
        
        // Enable PDF attachment within EML (1 = yes, 0 = no)
        pdf: 0,
        pdf_name: "document.pdf"
    },

    // ============================================================================
    // SMTP & OWA CONFIGURATION
    // ============================================================================
    // All SMTP and OWA server configurations are now in smtp.js
    // Edit smtp.js to add/modify your email sending servers
    // ============================================================================

};

