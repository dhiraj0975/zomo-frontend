// Utils
import ROLE from '@common/constants/roles';

export const modulesAccess = {
  organizationAdmin: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
  activityApprovals: [ROLE.ORGANIZATION_ADMIN],
  biometrics: [ROLE.ORGANIZATION_ADMIN],
  challenges: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
  chat: {
    chat: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
    bannedWord: [ROLE.ORGANIZATION_ADMIN],
    chatSettings: [ROLE.ORGANIZATION_ADMIN],
  },
  communication: [ROLE.ORGANIZATION_ADMIN],
  covid: [ROLE.ORGANIZATION_ADMIN],
  dashboard: [
    ROLE.ORGANIZATION_ADMIN,
    ROLE.BROKER_ADMIN,
    ROLE.BROKER,
    ROLE.REGIONAL_ADMIN,
    ROLE.CHAMPION,
  ],
  documents: {
    document: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
    file: [ROLE.ORGANIZATION_ADMIN],
  },
  eha: [ROLE.ORGANIZATION_ADMIN],
  event: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
  forms: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
  incentive: {
    addCustomPoint: [ROLE.ORGANIZATION_ADMIN],
    customPointSync: [ROLE.ORGANIZATION_ADMIN],
    customPointList: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
    uploadCustomPoints: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
  },
  massCommunication: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
  media: [ROLE.ORGANIZATION_ADMIN],
  organization: [ROLE.ORGANIZATION_ADMIN],
  programs: [ROLE.ORGANIZATION_ADMIN],
  quickLinks: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
  reports: [
    ROLE.ORGANIZATION_ADMIN,
    ROLE.CHAMPION,
    ROLE.BROKER_ADMIN,
    ROLE.BROKER,
    ROLE.REGIONAL_ADMIN,
  ],
  theme: {
    themeSettings: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
    dashboardImageSettings: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
    dashboardWidgetSettings: [ROLE.ORGANIZATION_ADMIN],
    editOrganization: [ROLE.CHAMPION],
  },
  upcomingActivities: [ROLE.ORGANIZATION_ADMIN],
  users: {
    users: [ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION],
    assignChampion: [ROLE.ORGANIZATION_ADMIN],
    census: [ROLE.ORGANIZATION_ADMIN],
    loginAgreement: [ROLE.ORGANIZATION_ADMIN],
    loginPopup: [ROLE.ORGANIZATION_ADMIN],
    surveyPopup: [ROLE.ORGANIZATION_ADMIN],
  },
};

export const brokerAdminModulesAccess = {
  brokerAdmin: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
  dashboard: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
  firmManagement: {
    firmProfile: [ROLE.BROKER_ADMIN],
    regions: {
      list: [ROLE.BROKER_ADMIN, ROLE.REGIONAL_ADMIN],
      add: [ROLE.BROKER_ADMIN, ROLE.REGIONAL_ADMIN],
    },
    regionalAdministrators: {
      list: [ROLE.BROKER_ADMIN],
      add: [ROLE.BROKER_ADMIN],
    },
    brokers: {
      list: [ROLE.BROKER_ADMIN, ROLE.REGIONAL_ADMIN],
      add: [ROLE.BROKER_ADMIN, ROLE.REGIONAL_ADMIN],
    },
    clientList: {
      list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      users: {
        list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
        editUser: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      },
      brokers: {
        list: [ROLE.BROKER_ADMIN, ROLE.REGIONAL_ADMIN],
      },
    },
  },
  reports: {
    reportDownload: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
  },
  programAdministration: {
    clientManagement: {
      list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      departments: {
        list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      },
      locations: {
        list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
        viewUsers: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      },
    },
    formPrograms: {
      list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      managePrograms: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      formCustomization: {
        physician: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
        dentist: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
        optometrist: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
        tobaccoAffidavitForm: [
          ROLE.BROKER_ADMIN,
          ROLE.BROKER,
          ROLE.REGIONAL_ADMIN,
        ],
      },
    },
    quickLinks: {
      list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      managerQuickLinks: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
    },
    challenges: {
      list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
    },
    events: {
      list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
    },
    incentives: {
      list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      manageIncentives: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
    },
    upcomingActivities: {
      list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      view: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      add: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
    },
    documents: {
      fileList: {
        list: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
        viewFiles: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
        addFile: [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      },
    },
  },
};
