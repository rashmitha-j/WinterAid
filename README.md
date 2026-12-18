\# ❄️ WinterAid – Smart Winter Donation \& Distribution Platform



\*\*Share Warmth. Change Lives.\*\*



WinterAid is a web-based winter donation platform that helps people register essential winter donations such as blankets, jackets, sweaters, gloves, and woollen socks.



The platform provides a simple way for donors to submit winter essentials and allows visitors to explore available donations. It uses AWS cloud storage to securely store donation images.



🌐 \*\*Live Demo:\*\* https://winter-aid.vercel.app



💻 \*\*GitHub Repository:\*\* https://github.com/rashmitha-j/WinterAid



\---



\## 🎯 Problem Statement



During winter, many people in vulnerable communities struggle to access basic winter essentials. At the same time, individuals willing to donate clothes and blankets may not have a simple digital platform to register their contributions.



WinterAid aims to make winter donations easier to register, view, and organize through a centralized web application.



\## 💡 Our Solution



WinterAid provides a simple online platform where donors can:



\- Register winter essentials they wish to donate.

\- Specify item type, quantity, and city.

\- Upload an optional donation image.

\- View registered donations in the community contributions section.



This helps make winter donation information more accessible and organized.



\## ✨ Features



\- \*\*Donation Registration:\*\* Submit details of winter essentials.

\- \*\*Multiple Donation Categories:\*\* Blankets, winter jackets, sweaters, gloves, woollen socks, and other items.

\- \*\*Image Upload:\*\* Upload donation images.

\- \*\*Community Donations:\*\* View registered donations.

\- \*\*Cloud Database:\*\* Store donation information using MongoDB Atlas.

\- \*\*Cloud Image Storage:\*\* Store uploaded images using Amazon S3.

\- \*\*Responsive Interface:\*\* Simple interface designed for easy navigation.



\## 🛠️ Technology Stack



| Layer               | Technologies              |

| ------------------- | ------------------------- |

| Frontend            | React, Vite, Tailwind CSS |

| Backend             | Node.js, Express.js       |

| Database            | MongoDB Atlas, Mongoose   |

| Cloud Storage       | AWS Amazon S3             |

| AWS SDK             | AWS SDK for JavaScript    |

| Frontend Deployment | Vercel                    |

| Backend Deployment  | Render                    |

| Version Control     | Git, GitHub               |



\## ☁️ AWS Integration



WinterAid integrates Amazon Web Services for cloud-based image storage.



\*\*Amazon S3\*\*



\- Stores images uploaded with donation submissions.

\- Uses a private S3 bucket.

\- Backend uploads images using the AWS SDK.

\- Generates temporary signed URLs to display stored images.



AWS credentials are configured through environment variables and are not included in the source code.



\## 🏗️ System Architecture



```mermaid

flowchart TD

&#x20;   A\[Donor / Visitor] --> B\[React Frontend]

&#x20;   B --> C\[Express Backend API]

&#x20;   C --> D\[MongoDB Atlas]

&#x20;   C --> E\[AWS S3]

&#x20;   E --> C

&#x20;   C --> B

&#x20;   B --> F\[Display Available Donations]

```



\### Application Flow



1\. A donor opens the WinterAid website.

2\. The donor enters donation details.

3\. If an image is selected, the frontend uploads it to the backend.

4\. The backend stores the image in Amazon S3.

5\. Donation information and the S3 image key are saved in MongoDB Atlas.

6\. The frontend retrieves and displays available donations.



\## 🚀 Live Deployment



\- \*\*Frontend:\*\* https://winter-aid.vercel.app

\- \*\*Backend API:\*\* https://winteraid.onrender.com



\## 💻 Run Locally



\### Prerequisites



\- Node.js and npm

\- MongoDB Atlas account

\- AWS account with an S3 bucket



\### 1. Clone the repository



```bash

git clone https://github.com/rashmitha-j/WinterAid.git

cd WinterAid

```



\### 2. Configure the backend



```bash

cd server

npm install

```



Create a `.env` file inside the `server` directory:



```env

PORT=5001

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_jwt\_secret

AWS\_REGION=your\_aws\_region

AWS\_BUCKET\_NAME=your\_s3\_bucket\_name

AWS\_ACCESS\_KEY\_ID=your\_aws\_access\_key

AWS\_SECRET\_ACCESS\_KEY=your\_aws\_secret\_key

```



Start the backend:



```bash

npm run dev

```



\### 3. Configure the frontend



Open another terminal:



```bash

cd client

npm install

```



Create a `.env.local` file inside the `client` directory:



```env

VITE\_API\_URL=http://localhost:5001

```



Start the frontend:



```bash

npm run dev

```



Open the local URL displayed by Vite in your browser.



\## 🔐 Security



\- Sensitive credentials are stored in environment variables.

\- Environment files are excluded from Git.

\- The S3 bucket blocks public access.

\- Temporary signed URLs are used to access uploaded images.

\- Backend validation limits image uploads to 5 MB.



\## 🔮 Future Enhancements



\- Donor, volunteer, and NGO accounts.

\- Donation claiming and distribution tracking.

\- NGO and shelter registration.

\- Donation status updates.

\- Location-based donation discovery.

\- Analytics for donation and distribution activities.



\## ❤️ Our Goal



Our goal is to use technology and cloud services to encourage generosity, improve donation organization, and help make winter warmer for communities in need.



\*\*Give warmth. Give hope. Make a difference with WinterAid.\*\*



