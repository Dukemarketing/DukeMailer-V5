
╔══════════════════════════════════════════════════════════════════════════════╗
║                                                                              ║
║                      DukeNodeMailer v2.10                                    ║
║                 Professional Email Sending Solution                           ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝

QUICK START
===========

1. Double-click "Start_DukeMailer.bat" or "DukeNodeMailer.exe" to run

2. Before first run, configure your settings:
   - smtp.js      : Add your SMTP server credentials
   - config.js    : Configure email options and headers
   - list.txt     : Add recipient email addresses (one per line)
   - links.txt    : Add your links
   - Subjects.txt : Add email subjects

3. Follow the interactive prompts in the application


FILE DESCRIPTIONS
=================

DukeNodeMailer.exe     - Main application (DO NOT MODIFY)
Start_DukeMailer.bat   - Easy launcher script

Configuration Files (EDIT THESE):
---------------------------------
├── smtp.js            - SMTP/OWA server configuration
├── config.js          - Email settings, headers, attachments
├── list.txt           - Recipient email list
├── links.txt          - Links to embed in emails
├── Subjects.txt       - Email subject lines
├── Fromemails.txt     - Sender email addresses
├── fnames.txt         - First names for personalization
├── lnames.txt         - Last names for personalization
├── companyNames.txt   - Company names for placeholders
├── words.txt          - Random words for placeholders
└── cids.json          - Content ID mappings

Templates:
----------
├── letters/           - Email templates (HTML/JS)
│   ├── html/          - HTML letter templates
│   └── js/            - JavaScript letter generators
├── attach.html        - Primary attachment template
├── attach1.html       - Secondary attachment template
└── attach.eml         - EML attachment template

Resources:
----------
├── images/            - Image assets for emails
└── licensing/         - License management files


PLACEHOLDER REFERENCE
====================

See "placeholdersmeaning.txt" or "Dukemailerplaceholders.pdf" for full list.

Common placeholders:
  ##victimemail##      - Recipient's email address
  ##victimdomain##     - Recipient's domain (gmail.com)
  ##victimdomain1##    - Domain without TLD (gmail)
  ##victimname##       - Recipient's username
  ##randomString##     - Random alphanumeric string
  ##stringupper13##    - 13-char uppercase string
  ##link##             - Link from links.txt
  ##num6##             - Random 6-digit number


SUPPORT
=======

For support, contact the developer.


LICENSE
=======

This software requires a valid license key to operate.
Enter your license key when prompted on first run.

