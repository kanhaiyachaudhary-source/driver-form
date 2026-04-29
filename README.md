# GDD Submission Form

Good Driver Discount application form. Users fill in their details, submit, and the data is stored for validation against the policy database.

## Run locally
```bash
npm install
npm run dev
```
Open: http://localhost:3000

## Deploy to Vercel
1. Push to a new GitHub private repo called `driver-form`
2. Go to vercel.com → Add New Project → Import repo
3. Deploy — get a public URL

## Form fields included
### Personal Information
- Full name, Date of birth, Driver license number, State issued
- Years licensed, Annual mileage

### Policy Information  
- Policy number (primary key for database lookup)
- Insurance company, Years insured
- Policy status, Driver status, Vehicle type
- Multi-car policy, Coverage lapse, Defensive driving course

### Violation History (Last 36 months)
- At-fault accidents (0-5+)
- Minor violations (0-5+)
- Major violations (Yes/No)
- DUI/DWI history (Yes/No)
- SR-22 required (Yes/No)
- Date of last accident

### Declaration
- Applicant signature, Submission date

## API
- POST /api/submit — submit a form
- GET /api/submit — get all submissions (for admin/debug)

## Submission ID format
`PolicyNumber-FirstName-LastName` (e.g. `POL-2024-001234-JOHN-SMITH`)
This is also the SharePoint folder name when SharePoint integration is added.
