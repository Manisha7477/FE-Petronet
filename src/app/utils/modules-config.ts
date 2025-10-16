// app/utils/modules-config.ts

export interface Submodule {
  id: string;
  name: string;
  route: string;
  icon: string; // added icon property
}

export interface Module {
  id: string;
  name: string;
  submodules: Submodule[];
}

export const modules: Module[] = [
  {
    id: 'station-operations',
    name: 'Station Operations & Maintenance',
    submodules: [
      {
        id: 'digital-logbook',
        name: 'Digital Logbook',
        route: '/digital-logbook',
        icon: '/icons/logbook.png',
      },
      {
        id: 'moc',
        name: 'MoC(Management of Change)',
        route: '/moc',
        icon: '/icons/moc.png',
      },
      {
        id: 'hse-incident-reporting',
        name: 'HSE Incident Reporting',
        route: '/hse-incident-reporting',
        icon: '/icons/hse.png',
      },
      {
        id: 'permit-management',
        name: 'Permit Management',
        route: '/permit-management',
        icon: '/icons/permit.png',
      },
      {
        id: 'gatepass-management',
        name: 'GatePass Management',
        route: '/gatepass-management',
        icon: '/icons/gatepass.png',
      },
    ],
  },
  {
    id: 'hr-management',
    name: 'HR & Admin',
    submodules: [
      {
        id: 'employee-personal-updates',
        name: 'Employee Personal Updates',
        route: '/employee-personal-updates',
        icon: '/icons/employee.png',
      },
      {
        id: 'hr-action-tracker-employer',
        name: 'HR Action Tracker Employer',
        route: '/hr-action-tracker-employer',
        icon: '/icons/hr.png',
      },
      {
        id: 'circular-management',
        name: 'Circular Management',
        route: '/circular-management',
        icon: '/icons/circular.png',
      },
      {
        id: 'leave-management',
        name: 'Leave Management',
        route: '/leave-management',
        icon: '/icons/leave.png',
      },
      {
        id: 'training-planner',
        name: 'Training Planner',
        route: '/training-planner',
        icon: '/icons/training.png',
      },
      {
        id: 'travel-expense-claims',
        name: 'Travel Expense Claims',
        route: '/travel-expense-claims',
        icon: '/icons/travel.png',
      },
      {
        id: 'claim-management',
        name: 'Claim Management',
        route: '/claim-management',
        icon: '/icons/claim.png',
      },
    ],
  },
];
