import {AppCategory, AppPlatform, AppRecord, AppStatus} from '../types/app';

export const APP_CATEGORIES: AppCategory[] = [
  'Finance',
  'Productivity',
  'Utilities',
  'Communication',
  'Games',
  'Entertainment',
  'Other',
];

export const APP_PLATFORMS: AppPlatform[] = ['Android', 'Web', 'Android + Web'];

export const APP_STATUSES: AppStatus[] = [
  'Published',
  'Beta',
  'In Development',
  'Ready for Release',
  'Coming Soon',
];

/**
 * Centralized application directory database.
 * Adding a new AppRecord here automatically creates:
 * - Directory card entry in /apps
 * - Dedicated landing page at /apps/{slug}
 * - Dedicated Privacy Policy at /apps/{slug}/privacy-policy
 * - Dedicated Terms of Service at /apps/{slug}/terms-of-service
 * - Dedicated Data Deletion guide at /apps/{slug}/data-deletion
 * - Support pre-selection in /contact and Legal Center listing in /legal
 */
export const APPS_DATA: AppRecord[] = [
  {
    id: 'takalog-money-tracker',
    slug: 'takalog-money-tracker',
    name: 'Takalog Money Tracker',
    shortDescription:
      'A personal money management application designed to help users track income, expenses, balances, and financial activities.',
   longDescription:
  'TakaLog Money Tracker is an offline-first personal finance application developed by Masud Labs. It helps users record income, expenses, account balances, and lend-and-borrow activities. Financial records are stored locally on the Android device, with optional Google Sign-In and encrypted Google Drive app-private backup and restore. The app also supports manual backup and restore. It does not provide hosted cloud synchronization of financial records.',    category: 'Finance',
    platform: 'Android',
    status: 'Ready for Release',
    iconKey: 'takalog',
    accent: 'violet',
    featured: true,
    screenshots: [],
   features: [
  {
    title: 'Income and Expense Tracking',
    description:
      'Record daily income and expenses with transaction amounts, dates, categories, and notes.',
    state: 'implemented',
  },
  {
    title: 'Categories and Balance Summaries',
    description:
      'Organize financial transactions into categories and review account balances and financial summaries.',
    state: 'implemented',
  },
  {
    title: 'Lend and Borrow Records',
    description:
      'Maintain personal lending and borrowing records with related people, amounts, dates, and notes.',
    state: 'implemented',
  },
  {
    title: 'Offline Local Storage',
    description:
      'Store financial records locally using Room and SQLite for offline access.',
    state: 'implemented',
  },
  {
    title: 'Google Sign-In',
    description:
      'Connect a Google account through Android Credential Manager for optional Google Drive backup.',
    state: 'implemented',
  },
  {
    title: 'Encrypted Google Drive Backup and Restore',
    description:
      'Upload, list, download, restore, and delete AES-256-GCM encrypted backup archives in the private Google Drive appDataFolder.',
    state: 'implemented',
  },
  {
    title: 'Manual Backup and Restore',
    description:
      'Export and restore backup files manually using Android file access controls.',
    state: 'implemented',
  },
],
   
privacyPolicy: {
  isDraftNotice: false,
  lastUpdated: 'November 24, 2026',

  introduction:
    'TakaLog Money Tracker is an offline-first personal finance application developed by Masud Labs. This Privacy Policy explains how the app handles information when you use its financial tracking, Google Sign-In, and optional Google Drive backup features.',

  informationCollected: [
    'Financial information entered by users, including income, expenses, transaction amounts, dates, categories, descriptions, and optional notes.',
    'Lend-and-borrow records and related information entered by users, such as names, contact details, amounts, dates, and notes where provided.',
    'Google account information when users choose Google Sign-In, including account identifier, email address, display name, and profile photo URL when available.',
    'Application preferences and settings required to operate the app.',
  ],

  informationProcessed: [
    'Financial records are processed locally on the device to calculate balances, summaries, and transaction reports.',
    'When Google Drive backup is enabled, the app creates encrypted backup archives and uploads them to the connected Google account.',
    'When a user restores a backup, the selected backup archive is downloaded and processed by the app.',
  ],

  devicePermissions: [
    {
      permission: 'Internet Access',
      purpose:
        'Required for Google Sign-In and optional Google Drive backup and restore operations.',
    },
    {
      permission: 'Network State',
      purpose:
        'Used to determine network connectivity for backup operations.',
    },
    {
      permission: 'Notifications',
      purpose:
        'Used for app notifications and background backup-related notifications where applicable.',
    },
    {
      permission: 'Biometric Authentication',
      purpose:
        'Used to support biometric authentication features where enabled by the user.',
    },
  ],

  googleSignIn: {
    applicable: true,
    details:
      'TakaLog uses Google Sign-In through Android Credential Manager. If you choose to connect a Google account, the app receives account identification information such as your Google account identifier, email address, display name, and profile photo URL when available. This information is used to identify the connected account for optional Google Drive backup. The app does not receive your Google account password.',
  },

  googleDriveApi: {
    applicable: true,
    details:
      'TakaLog uses the Google Drive API with the https://www.googleapis.com/auth/drive.appdata scope. This permission allows the app to store and manage its own backup files in the private Google Drive appDataFolder. It does not provide access to your ordinary Google Drive files. Backup files use the .tkb format and are encrypted using AES-256-GCM before upload. The app supports uploading, listing, downloading, restoring, and deleting its backup files.',
  },

  dataStorageAndSecurity:
    'TakaLog stores financial records locally using a Room/SQLite database on your Android device. Optional Google Drive backup archives are encrypted using AES-256-GCM before being uploaded over HTTPS. No electronic storage or transmission method can be guaranteed completely secure. Users should protect their devices, Google accounts, and backup recovery information.',

  dataSharing:
    'Masud Labs does not sell, rent, or trade users’ personal or financial information. Information is transmitted to Google when users choose Google Sign-In or Google Drive backup. Google processes information under its own privacy policies and terms. The reviewed application source does not include advertising or analytics SDK integrations.',

  dataRetention:
    'Local financial records remain on your device until you delete them, clear the app storage, or uninstall the app. Google Drive backup files remain in the app-private appDataFolder until deleted through the app or managed through your Google Account. Disconnecting Google Drive stops the app’s backup connection but does not automatically delete previously uploaded backup files.',

  userRights: [
    'Access and manage financial records stored locally in the app.',
    'Export or restore backup files using the available backup features.',
    'Disconnect Google Drive access through the app or revoke access through Google Account settings.',
    'Delete available cloud backup files through the app’s backup management interface.',
    'Contact Masud Labs for privacy-related questions or assistance.',
  ],

  accountAndDataDeletion:
    'You can remove local app data by clearing the app storage or uninstalling TakaLog. You can delete available Google Drive backup files through the app’s backup management interface. Disconnecting Google Drive alone does not delete existing backup files. For assistance, contact masudlabssupport@gmail.com or follow the instructions on the TakaLog Data Deletion page.',

  childrensPrivacy:
    'TakaLog is not specifically designed for children under the age of 13. Masud Labs does not knowingly collect personal information from children through a separate account registration system.',

  policyChanges:
    'Masud Labs may update this Privacy Policy when app functionality, data handling practices, or applicable legal requirements change. Updated versions will be published on this page with a revised effective date.',
},

   
  termsOfService: {
      isDraftNotice: true,
      lastUpdated: 'November 24, 2026',
      acceptanceOfTerms:
        'By installing, accessing, or using TakaLog Money Tracker, you agree to these Terms of Service. If you do not agree, do not use the application.',
      permittedUse:
        'TakaLog is an offline-first personal finance record-keeping application for recording and reviewing income, expenses, account balances, categories, and personal lend-and-borrow records. It is provided for personal use and is not a bank, payment service, accounting service, or financial advisory service.',
      userResponsibilities: [
        'You are responsible for the accuracy and lawfulness of the financial entries and personal details you enter, including names, phone numbers or notes, amounts, dates, and reminders in lend-and-borrow records.',
        'Keep your Android device and any Google Account used with TakaLog secure. Only connect a Google Account that you are authorized to use.',
        'If you use encrypted backup and restore, keep your recovery passphrase safe. A backup may not be recoverable if the required passphrase is lost or forgotten.',
        'Check that backups complete successfully and keep a separate copy of important exported backup files. Disconnecting Google Drive does not delete backup files already stored there.',
        'Use the application only for lawful personal purposes. Do not attempt unauthorized access to another person’s device, Google Account, or data, or interfere with the application or its services.',
      ],
      intellectualProperty:
        'The TakaLog application, its original source code, interface, branding, graphics, and documentation are owned by Masud Labs, except for third-party components governed by their own licenses and terms.',
      serviceAvailability:
  'TakaLog Money Tracker is prepared for release. Public availability and distribution depend on the applicable platform review and release process. Features may change in future versions. The application is provided without a guarantee of uninterrupted, error-free, or permanently available operation. Google Sign-In and Google Drive backup functions also depend on services operated by Google.',      thirdPartyServices:
        'The inspected TakaLog source uses Android Credential Manager for Google Sign-In and the Google Drive API with the https://www.googleapis.com/auth/drive.appdata scope for optional backup and restore in the private Google Drive appDataFolder. The inspected source does not implement Firebase Authentication, Cloud Firestore, or a Masud Labs hosted account or financial-record synchronization backend. Google services are provided by Google LLC and are subject to Google’s own terms and privacy policies.',
      disclaimer:
        'TakaLog is a personal record-keeping tool. It does not connect to banks or verify transactions with financial institutions, and it does not provide financial, banking, tax, investment, accounting, or legal advice. You should independently verify important records and decisions. To the maximum extent permitted by law, the application is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind.',
      limitationOfLiability:
        'To the maximum extent permitted by applicable law, Masud Labs will not be liable for indirect, incidental, special, consequential, or financial losses arising from use or inability to use TakaLog, inaccurate user-entered records, device loss or failure, forgotten recovery passphrases, failed or unavailable backups, or interruptions or changes to Google services. Nothing in these terms excludes liability that cannot lawfully be excluded.',
      changesToTerms:
        'Masud Labs may update these Terms when the application, its services, or applicable requirements change. The revised version and its effective date will be published on this page. Where required by applicable law, users will be notified of material changes.',
    },
    dataDeletion: {
      isDraftNotice: true,
      lastUpdated: 'November 24, 2026',
      accountDeletionInstructions: [
        'TakaLog does not create a separate Masud Labs hosted user account. Google Sign-In is used to identify the Google account connected to the optional Google Drive backup feature; the inspected source stores the connected account details in the app’s local preferences.',
        'To remove the Google account connection from TakaLog, open the app’s Backup & Restore screen and use Disconnect. This removes the app’s locally stored connected-account state and stops the current connection; it does not delete backup files already stored in Google Drive.',
        'If you also want to revoke TakaLog’s Google authorization, review the third-party app access section of your Google Account and remove TakaLog’s access there. Revoking access alone should not be treated as confirmation that existing backup files have been deleted.',
        'For help understanding these steps, contact masudlabssupport@gmail.com. Masud Labs cannot directly browse or delete files in your private Google Drive appDataFolder from a hosted account system because the inspected source contains no such backend.',
      ],
      personalDataDeletionInstructions: [
        'To erase TakaLog data stored on your Android device, open Android Settings > Apps > TakaLog Money Tracker > Storage > Clear storage / Clear data. The exact wording may vary by Android version and device manufacturer.',
        'Alternatively, uninstall TakaLog. The inspected Android manifest disables Android app backup (android:allowBackup="false"). Clearing storage or uninstalling removes the app’s local database and preferences, including locally stored transaction, category, lend-and-borrow, app-setting, and connected-account data.',
        'If you exported a local .tkb backup through Android’s file picker, that file is saved to a location you selected and is outside the app’s private storage. Find and delete that exported file separately if you no longer want to retain it.',
        'Deleting local app data does not delete Google Drive backups. Follow the cloud-backup deletion steps below as a separate action.',
      ],
      cloudDataHandling:
        'Optional cloud backups are encrypted .tkb archives stored in the connected Google Account’s private Google Drive appDataFolder. The inspected backup serializer includes app settings, categories, financial transactions, lend-and-borrow people, and lend-and-borrow entries in the archive. The source implements in-app listing and deletion of individual remote backup files. Before deleting them, open Backup & Restore while the Google Account is still connected, turn off Auto Background Backup, then use the delete control beside each listed Google Drive backup and repeat until the list is empty. Verify the list is empty before disconnecting the account. Disconnecting Google Drive, signing out, clearing app storage, or uninstalling TakaLog does not itself delete already uploaded Drive backup files. The inspected source does not use Firebase or a separate cloud database for financial-record synchronization.',
      localDataHandling:
        'The app stores financial records in a local Room / SQLite database and app preferences in Android DataStore. Clearing app storage or uninstalling removes this app-private local data. This is permanent unless you have a usable backup. Exported .tkb files saved through the Android file picker are stored wherever you chose and must be deleted separately. Do not clear storage or uninstall until you have exported anything you want to keep.',
      supportNotes:
        'For assistance understanding local-data removal, Google account disconnection, or the in-app Drive backup deletion steps, contact masudlabssupport@gmail.com. Please do not email financial records, backup files, Google passwords, access tokens, or recovery passphrases.',
    },
  },



];

export function getAppBySlug(slug: string | undefined): AppRecord | undefined {
  if (!slug) return undefined;
  return APPS_DATA.find((app) => app.slug === slug);
}

export function getFeaturedApps(): AppRecord[] {
  return APPS_DATA.filter((app) => app.featured);
}
