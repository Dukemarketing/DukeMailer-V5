Email Sender Tools

Introduction
------------
This script is designed to send emails to a list of recipients with optional attachments, QR codes, and custom content. It allows for concurrent email sending to optimize performance and includes configurable options for different email settings.

Requirements
------------
1. Node.js: Ensure you have Node.js installed on your machine. You can download it from the Node.js official website (https://nodejs.org/).
2. Dependencies: This script requires several npm packages. Install them by running the following command in your terminal:
   npm install --no-bin-links

Configuration
-------------
### Configuration Variables
- sendAsImage: Set to true if you want to send the email as an image. Default is false.
- sendAttachment: Set to true if you want to include attachments in the email. Default is false.
- sendMultipleAttachments: Set to true if you want to send multiple attachments. Default is true.
- embedLink: Set to true if you want to embed links in the email. Default is true.
- testEmail: The email address to send test emails to.
- testAfterSends: The number of emails to send before sending a test email. Default is 500.

### Files Required
- list.txt: A file containing the list of recipient email addresses, one per line.
- config.json: Configuration file containing SMTP settings and email content templates.
- cids.json: File containing CID (Content-ID) mappings for inline images.
- attach.html: HTML template for email attachment.
- attach1.html: HTML template for additional attachment (used if sendMultipleAttachments is true).
- letter.html: HTML template for the email body (if contentChoice is 'html').
- letter.js: JavaScript file to generate email content (if contentChoice is 'js').

### Example config.json
{
    "smtp": {
        "host": "smtp.example.com",
        "port": 587,
        "secure": false,
        "auth": {
            "user": "your_email@example.com",
            "pass": "your_password"
        },
        "fromName": "Your Name",
        "fromEmail": "your_email@example.com"
    },
    "subject": "Your Email Subject",
    "customHeaders": {
        "X-Custom-Header": "HeaderValue"
    },
    "enableCustomHeaders": true,
    "enableHTMLImage": true,
    "enableAttachment": true
}

How to Use
----------
1. Place the required files (list.txt, config.json, cids.json, attach.html, attach1.html, letter.html, letter.js) in the same directory as the script.
2. Open a terminal and navigate to the directory containing the script and required files.
3. Run the script using the following command:
   node main.js

4. The script will ask you to choose the content type for the email body (js or html). Type your choice and press Enter.
5. The script will start sending emails to the recipients listed in list.txt. It will log the progress in the terminal.

Practical Uses and Examples
---------------------------
1. **Bulk Email Sending**: Use this script to send bulk emails for marketing campaigns, newsletters, or notifications.
2. **Personalized Emails**: Customize the email content for each recipient using placeholders in the config.json and email templates.
3. **Attachments**: Send emails with attachments such as PDFs, images, or other files. Use the sendAttachment and sendMultipleAttachments flags to control the attachments.
4. **Inline Images**: Include inline images in the email body using CID (Content-ID) mappings defined in cids.json.


1. Run the script:
   npm start

2. Choose the content type (js or html) when prompted.
3s. The script will send the emails concurrently, with a concurrency level of 10 (you can adjust this value in the script).

Contact
-------
For any issues or questions, please contact the script author at @tensmal on Telegram.

