import ROLE from '@common/constants/roles';

export const modulesAccess = {
  physician: {
    dashboard: [ROLE.PHYSICIAN],
    biometrics: {
      addBiometrics: [],
      allPatients: {
        list: [],
        viewUserBiometric: {
          list: [],
        },
      },
    },
    dentalVisits: {
      addDentalVisit: [],
      allPatients: {
        list: [],
      },
    },
    optometryVisits: {
      addOptometryVisit: [],
      allPatients: {
        list: [],
      },
    },
    diseases: {
      addDiseases: [ROLE.PHYSICIAN],
      allPatients: {
        list: [ROLE.PHYSICIAN],
      },
    },
    manageProfile: {
      editProfile: [ROLE.PHYSICIAN],
      editPassword: [ROLE.PHYSICIAN],
    },
  },
  globalCoachAndCoach: {
    globalCoachDashboard: [ROLE.GLOBAL_COACH],
    coachDashboard: [ROLE.COACH],
    coachAssignmentsList: {
      list: [ROLE.GLOBAL_COACH],
      add: [ROLE.GLOBAL_COACH],
      assignCoach: [ROLE.GLOBAL_COACH, ROLE.COACH],
    },
    administration: {
      organizations: {
        list: [ROLE.GLOBAL_COACH, ROLE.COACH],
        planLabel: [ROLE.GLOBAL_COACH, ROLE.COACH],
        users: {
          list: [ROLE.GLOBAL_COACH, ROLE.COACH],
          comments: {
            list: [ROLE.GLOBAL_COACH, ROLE.COACH],
            addType: [ROLE.GLOBAL_COACH, ROLE.COACH],
          },
          incentiveSummary: [ROLE.GLOBAL_COACH, ROLE.COACH],
          ehrAssessment: [ROLE.GLOBAL_COACH, ROLE.COACH],
          ehaResults: [ROLE.GLOBAL_COACH, ROLE.COACH],
          eventAttendance: [ROLE.GLOBAL_COACH, ROLE.COACH],
          biometrics: [ROLE.GLOBAL_COACH, ROLE.COACH],
          myPlans: [ROLE.GLOBAL_COACH, ROLE.COACH],
        },
      },
      users: {
        list: [ROLE.GLOBAL_COACH, ROLE.COACH],
        comments: {
          list: [ROLE.GLOBAL_COACH, ROLE.COACH],
          addType: [ROLE.GLOBAL_COACH, ROLE.COACH],
        },
        incentiveSummary: [ROLE.GLOBAL_COACH, ROLE.COACH],
        ehrAssessment: [ROLE.GLOBAL_COACH, ROLE.COACH],
        eventAttendance: [ROLE.GLOBAL_COACH, ROLE.COACH],
        ehaResults: [ROLE.GLOBAL_COACH, ROLE.COACH],
        biometrics: [ROLE.GLOBAL_COACH, ROLE.COACH],
        myPlans: [ROLE.GLOBAL_COACH, ROLE.COACH],
      },
      coaches: {
        list: [ROLE.GLOBAL_COACH],
        assessments: [ROLE.GLOBAL_COACH],
      },
      assignments: {
        list: [ROLE.COACH],
      },
      eventSlot: {
        list: [ROLE.COACH],
      },
      customPoint: {
        list: [ROLE.COACH],
      },
      myProfile: [ROLE.GLOBAL_COACH],
    },
    manageProfile: {
      editProfile: [ROLE.GLOBAL_COACH, ROLE.COACH],
      editPassword: [ROLE.GLOBAL_COACH, ROLE.COACH],
    },
  },
  globalDataManagerAndDataManager: {
    globalDataManagerDashboard: {
      list: [ROLE.GLOBAL_DATA_MANAGER],
      viewSubmittedForm: [ROLE.GLOBAL_DATA_MANAGER],
      editForm: [ROLE.GLOBAL_DATA_MANAGER],
    },
    dataManagerDashboard: {
      list: [ROLE.DATA_MANAGER],
      enterForm: [ROLE.DATA_MANAGER],
    },
    dataManagement: {
      globalDataManagerAssignments: {
        list: [ROLE.GLOBAL_DATA_MANAGER],
        users: {
          list: [ROLE.GLOBAL_DATA_MANAGER],
          viewSubmittedForm: [ROLE.GLOBAL_DATA_MANAGER],
          editForm: [ROLE.GLOBAL_DATA_MANAGER],
        },
      },
      dataManagerAssignments: {
        list: [ROLE.DATA_MANAGER],
        users: {
          list: [ROLE.DATA_MANAGER],
          viewSubmittedForm: [ROLE.DATA_MANAGER],
          editForm: [ROLE.DATA_MANAGER],
        },
      },
      submittedForms: {
        list: [ROLE.DATA_MANAGER],
      },
    },
    manageProfile: {
      editProfile: [ROLE.GLOBAL_DATA_MANAGER, ROLE.DATA_MANAGER],
      editPassword: [ROLE.GLOBAL_DATA_MANAGER, ROLE.DATA_MANAGER],
    },
  },
  adminDashboard: [
    ROLE.SUPER_ADMIN,
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
  ],
  organizations: {
    list: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    add: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    organizationInfo: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    generalSettings: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    dashboard: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    departments: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    locations: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    bannedWords: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    documents: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    widgetManagement: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    quickLink: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    supportInfo: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    assignChampion: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    addSSO: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    biometricProgram: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  internalLinks: {
    list: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    add: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  users: {
    usersList: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      tabSettings: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      resetPassword: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    roles: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    permissions: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    importRequest: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  hra: {
    questions: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      options: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
    },
    texts: {
      biometricsText: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      assessmentText: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    eha: {
      copy: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      settings: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    hraPreventativeCare: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    physicianCreditRemove: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    assessment: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      addBiometric: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      userAssessment: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    hraReset: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  languages: {
    availableLanguages: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    translation: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  events: {
    eventCategories: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    eventList: {
      copy: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
      viewTimeSlot: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ROLE.GLOBAL_COACH,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ROLE.GLOBAL_COACH,
        ],
        slotListing: {
          list: [
            ROLE.SUPER_ADMIN,
            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
            ROLE.CLIENT_ENGAGEMENT_MANAGER,
            ROLE.GLOBAL_COACH,
          ],
          attendeeList: [
            ROLE.SUPER_ADMIN,
            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
            ROLE.CLIENT_ENGAGEMENT_MANAGER,
            ROLE.GLOBAL_COACH,
          ],
        },
      },
    },
  },
  myPlan: {
    plans: {
      plans: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ROLE.GLOBAL_COACH,
        ],
        blocks: {
          list: [
            ROLE.SUPER_ADMIN,
            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
            ROLE.CLIENT_ENGAGEMENT_MANAGER,
            ROLE.GLOBAL_COACH,
          ],
          activities: {
            list: [
              ROLE.SUPER_ADMIN,
              ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
              ROLE.CLIENT_ENGAGEMENT_MANAGER,
              ROLE.GLOBAL_COACH,
            ],
            add: [
              ROLE.SUPER_ADMIN,
              ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
              ROLE.CLIENT_ENGAGEMENT_MANAGER,
              ROLE.GLOBAL_COACH,
            ],
          },
        },
      },
    },
    businessRules: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
    },
    assignPlan: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
      addPlan: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ROLE.GLOBAL_COACH,
        ],
      },
      viewPlan: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ROLE.GLOBAL_COACH,
        ],
        assignBusinessRule: {
          list: [
            ROLE.SUPER_ADMIN,
            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
            ROLE.CLIENT_ENGAGEMENT_MANAGER,
            ROLE.GLOBAL_COACH,
          ],
        },
      },
    },
    defaultDescription: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
    },
    customCompletion: {
      uploadCompletion: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
      completionList: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ROLE.GLOBAL_COACH,
        ],
        view: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ROLE.GLOBAL_COACH,
        ],
      },
      customCompletionAdd: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
    },
    activityApprovals: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
      view: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
      ],
    },
  },
  healthCheckupProgram: {
    formInstructions: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      edit: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      dental: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      optometrist: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      physician: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      tobacco: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    importHealthData: {
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      uploadHistory: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      errorCodeList: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    additional: {
      questionnaireSettings: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      questionnaireUsers: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  quickLink: {
    list: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    folders: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    quickLinks: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  communication: {
    emailConfigure: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    campaigns: {
      list: [ROLE.CHAMPION],
      add: [ROLE.CHAMPION],
    },
    templates: {
      list: [ROLE.CHAMPION],
      add: [ROLE.CHAMPION],
    },
    mailingGroups: {
      list: [ROLE.CHAMPION],
      add: [ROLE.CHAMPION],
    },
    assets: {
      list: [ROLE.CHAMPION],
      add: [ROLE.CHAMPION],
    },
  },
  activityTracker: {
    activities: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    forms: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      create: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    review: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      view: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  reimbursements: {
    list: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    forms: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      create: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    review: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      view: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  report: {
    reportDownload: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
        ROLE.COACH,
      ],
      addReport: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ROLE.GLOBAL_COACH,
        ROLE.COACH,
      ],
    },
    automaticReportSetting: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      addReport: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    organizationCensusDetails: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  activities: {
    activityList: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    categoryList: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  questions: {
    quizzes: {
      categories: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
      quiz: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        preview: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        viewSections: {
          list: [
            ROLE.SUPER_ADMIN,
            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
            ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ],
          add: [
            ROLE.SUPER_ADMIN,
            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
            ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ],
        },
        viewQuestions: {
          list: [
            ROLE.SUPER_ADMIN,
            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
            ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ],
          add: [
            ROLE.SUPER_ADMIN,
            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
            ROLE.CLIENT_ENGAGEMENT_MANAGER,
          ],
        },
      },
      scheduling: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        assignQuiz: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
      webinars: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        assignAllWebinars: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        assignAllWebinarsQuiz: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
    },
  },
  challenges: {
    challengeCategories: {
      biometricResultChallenges: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
      activityChallenges: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
      healthyHabitChallenges: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        cardDetail: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        squareDetail: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
      externalLinkChallenges: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
      recipeChallenges: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
    },
    scheduleChallenges: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    activities: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    importWeightLossData: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      errorCodeList: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  covid19: {
    vaccinationType: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    view: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  deviceConfigurations: {
    list: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    add: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  emotionalWellBeing: {
    copyData: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    journeyVideos: {
      tagList: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
      copySheetData: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      videoDataList: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  campaign: {
    campaignList: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      addReward: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      viewReward: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    insurancePlanList: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    settings: {
      pointSlider: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      spouse: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      tabSlider: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    dueDateText: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    incentiveReport: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  fitnessVideos: {
    videoSettings: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  trackers: {
    fitbitConfiguration: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    usdaConfiguration: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    deleteFitbitEmail: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
    fitbitUsers: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  diseaseManagement: {
    diseases: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      standardsCare: {
        list: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
        add: [
          ROLE.SUPER_ADMIN,
          ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
          ROLE.CLIENT_ENGAGEMENT_MANAGER,
        ],
      },
    },
    diseaseForms: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
      add: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
  marketingWebsite: {
    careers: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
    inquiries: {
      list: [
        ROLE.SUPER_ADMIN,
        ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
        ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ],
    },
  },
};
