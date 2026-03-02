<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Message de Contact</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .container {
            background-color: #f9fafb;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 30px;
        }
        h1 {
            color: #4f46e5;
            margin-top: 0;
        }
        .info {
            background-color: #fff;
            border-left: 4px solid #4f46e5;
            padding: 15px;
            margin: 20px 0;
        }
        .info-item {
            margin: 10px 0;
        }
        .label {
            font-weight: bold;
            color: #6b7280;
        }
        .message-content {
            background-color: #fff;
            padding: 20px;
            border-radius: 6px;
            margin-top: 20px;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            font-size: 12px;
            color: #6b7280;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Nouveau message de contact</h1>

        <div class="info">
            <div class="info-item">
                <span class="label">De :</span> {{ $contactName }}
            </div>
            <div class="info-item">
                <span class="label">Email :</span> <a href="mailto:{{ $contactEmail }}">{{ $contactEmail }}</a>
            </div>
            <div class="info-item">
                <span class="label">Sujet :</span> {{ $subject }}
            </div>
        </div>

        <div class="message-content">
            <p><strong>Message :</strong></p>
            <p>{{ $messageContent }}</p>
        </div>

        <div class="footer">
            <p>Ce message a été envoyé depuis le formulaire de contact de votre site web.</p>
        </div>
    </div>
</body>
</html>
