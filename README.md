## 🚀 Features

### 📊 Dashboard

- **Policy Statistics**: Overview of uploaded, reviewed, and compliant policies
- **Compliance Metrics**: Real-time compliance rates and scores
- **Conflict Detection**: Track overlapping and contradictory policies
- **Regulatory Updates**: Stay informed about latest regulatory changes
- **Compliance Scheduler**: Automated compliance checks with configurable schedules

### 🔍 Policy Management

- **Policy Upload**: Upload and store policies in the database
- **Policy Analysis**: AI-powered policy analysis and compliance checking
- **Remediation Assistance**: Automated suggestions for policy improvements
- **Policy Database**: Comprehensive policy storage and retrieval system
- **Workflow Management**: Track policy review and approval workflows

### ⚖️ Compliance & Conflicts

- **Policy Conflicts**: Identify and resolve conflicting policies
- **Compliance Checking**: Automated compliance verification against regulations
- **Remediation Agent**: AI-powered recommendations for policy fixes
- **Policy Comparison**: Side-by-side policy comparison tools

### 📖 Analysis Tools

- **Readability Analysis**: Evaluate policy document readability and clarity
- **Chat Assistant**: AI-powered assistant for policy-related queries
- **Focus Area Analysis**: Categorize and analyze policies by focus areas

### 👥 Role-Based Access

- **Approver Role**: Policy approval and review capabilities
- **Role-based UI**: Different interfaces based on user roles
- **Workflow Management**: Role-specific policy workflow handling

## 🛠️ Technology Stack

- **Frontend**: React 19.2.0 with Vite
- **Routing**: React Router DOM 7.11.0
- **HTTP Client**: Axios 1.13.2
- **Markdown Rendering**: React Markdown with GitHub Flavored Markdown support
- **Styling**: CSS with modern responsive design
- **Development**: ESLint for code quality, Vite for fast development

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd polsync
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🏗️ Project Structure

```
polsync/
├── public/
│   └── images/           # Static images (logos, assets)
├── src/
│   ├── api/             # API client and service functions
│   │   ├── client.js    # Base API client configuration
│   │   ├── checkpolicy.js    # Policy checking APIs
│   │   ├── homepage.js       # Dashboard data APIs
│   │   ├── regulatoryupdate.js # Regulatory updates APIs
│   │   └── scheduler.js      # Scheduler configuration APIs
│   ├── components/      # Reusable UI components
│   │   ├── Sidebar.jsx
│   │   ├── UserMenu.jsx
│   │   ├── chatpage/    # Chat assistant components
│   │   ├── checkpolicy/ # Policy checking components
│   │   ├── conflicts/   # Conflict resolution components
│   │   ├── dashboard/   # Dashboard widgets and cards
│   │   ├── policydatabase/   # Policy database components
│   │   └── readabilityanalysis/ # Readability analysis components
│   ├── Pages/           # Main page components
│   │   ├── HomePage.jsx
│   │   ├── CheckPolicy.jsx
│   │   ├── ConflictsPolicy.jsx
│   │   ├── PolicyDatabase.jsx
│   │   ├── ReadabilityAnalysis.jsx
│   │   └── ChatPage.jsx
│   ├── App.jsx         # Main application component
│   ├── main.jsx        # Application entry point
│   └── *.css          # Styling files
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint for code quality checks

## 🖥️ Usage

### Accessing the Application

1. Start the development server using `npm run dev`
2. Open your browser and navigate to the provided local URL (typically `http://localhost:5173`)
3. The application will load with the Dashboard as the default page

### Navigation

- Use the collapsible sidebar to navigate between different modules
- Click the hamburger menu (☰) to toggle sidebar visibility
- The top bar shows the current page title and navigation controls

### Key Workflows

#### Policy Upload and Analysis

1. Navigate to "Check Policy" or "Policy Database"
2. Upload policy documents for analysis
3. Review compliance scores and recommendations
4. Apply suggested fixes using the remediation agent

#### Conflict Resolution

1. Access the "Conflicts" section to view policy conflicts
2. Use the policy comparison modal for detailed analysis
3. Resolve conflicts through the provided tools

#### Compliance Monitoring

1. Monitor overall compliance from the Dashboard
2. Configure automated compliance checks via the Scheduler
3. Track policy review workflows in the Policy Database

## 🔌 API Integration

The application integrates with backend APIs for:

- Policy upload and storage
- Compliance analysis and scoring
- Conflict detection and resolution
- Regulatory update notifications
- Automated scheduling and workflows

API endpoints are configured in the `src/api/` directory with dedicated service files for each feature area.

## 🎨 UI Components

### Dashboard Components

- **StatCard**: Display key metrics and statistics
- **FlippableStatCard**: Interactive cards with front/back views
- **RegulatoryUpdatesCard**: Latest regulatory information
- **ComplianceSchedulerCard**: Scheduler configuration interface

### Policy Management Components

- **PolicyWorkflowCard**: Policy workflow status tracking
- **PolicyProgressBar**: Visual progress indicators
- **EditPolicyModal**: Policy editing interface
- **RemediationModal**: AI-powered remediation suggestions

### Analysis Components

- **AnalysisPill**: Readability metrics display
- **MessageBubble**: Chat interface components
- **SuggestionCard**: AI-generated suggestions

## 🔧 Configuration

### Environment Setup

- Configure API endpoints in the respective service files
- Adjust build settings in `vite.config.js`
- Customize ESLint rules in `eslint.config.js`

### Role Configuration

The application supports role-based access control. Currently configured roles:

- **Approver**: Full access to policy approval workflows

## 🚀 Deployment

### Production Build

```bash
npm run build
```
