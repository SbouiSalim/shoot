import { NavProps } from './config.types';

export const NavSections: NavProps = ({ adminView, t, navigate, User }) => {
    // Check if a stadium is selected
    const hasStadiumSelected = User?.currentStadium?.stadium_id;

    return !adminView
        ? [
              {
                  Icon: 'Dasboard',
                  text: t('Dashboard'),

                  pathname: '',
                  onClick: () => {
                      navigate('');
                  },
                  // Only show Dashboard if stadium is selected
                  ...(hasStadiumSelected ? {} : { hidden: true }),
              },
              {
                  Icon: 'Layers',
                  text: t('Stadiums'),
                  pathname: 'my-stadiums',
                  onClick: () => {
                      navigate('/my-stadiums');
                  },
              },

              //   {
              //       Icon: 'Globe',
              //       text: t('Events'),
              //       pathname: 'events',
              //       permissions: ['VIEW_EVENTS'],
              //       ...(hasStadiumSelected ? {} : { hidden: true }),
              //       items: [
              //           {
              //               text: t('EventList'),
              //               pathname: 'list',
              //               Icon: 'EventList',

              //               onClick: () => {
              //                   navigate(
              //                       '/events/list?eventType=MATCH_RESERVATION',
              //                   );
              //               },
              //           },
              //           {
              //               text: t('subscription'),
              //               pathname: 'subscription',
              //               onClick: () => {
              //                   navigate(
              //                       '/events/subscription?type=SUBSCRIPTION',
              //                   );
              //               },
              //           },
              //           {
              //               Icon: 'Calendar',
              //               text: t('Calendar'),
              //               pathname: 'calendar',
              //               onClick: () => {
              //                   navigate('/events/calendar');
              //               },
              //           },
              //       ],
              //   },

              {
                  Icon: 'Academy',
                  text: t('Academies'),
                  pathname: 'academies',
                  Academy: true,
                  ...(hasStadiumSelected ? {} : { hidden: true }),

                  items: [
                      {
                          text: t('Groups'),
                          permissions: ['VIEW_ACADEMY_GROUPS'],
                          pathname: 'groups',
                          onClick: () => {
                              navigate('/academies/groups');
                          },
                          Icon: 'Group',
                      },
                      {
                          text: t('Parents'),
                          permissions: ['VIEW_ACADEMY_GUARDIANS'],
                          pathname: 'parents',
                          onClick: () => {
                              navigate('/academies/parents');
                          },
                          Icon: 'User',
                      },
                      {
                          Icon: 'User',
                          text: t('Participants'),
                          pathname: 'participants',
                          permissions: ['VIEW_ACADEMY_PARTICIPANTS'],
                          onClick: () => {
                              navigate(
                                  '/academies/participants?status=ACTIVE%2CBLOCKED',
                              );
                          },
                      },
                      {
                          text: t('Coaches'),
                          pathname: 'coaches',
                          permissions: ['VIEW_EMPLOYEES'],
                          Icon: 'Coach',
                          onClick: () => {
                              navigate('/academies/coaches');
                          },
                      },
                      //   {
                      //       text: t('Invoices'),
                      //       pathname: 'invoices',
                      //       permissions: ['VIEW_ACADEMY_INVOICES'],
                      //       Icon: 'Invoice',
                      //       onClick: () => {
                      //           navigate('/academies/invoices');
                      //       },
                      //   },
                      {
                          text: t('Attendances'),
                          pathname: 'attendances',
                          permissions: ['VIEW_ACADEMY_ATTENDANCE'],
                          Icon: 'Attendance',
                          onClick: () => {
                              navigate('/academies/attendances');
                          },
                      },
                      {
                          text: t('Outfits'),
                          pathname: 'outfits',
                          permissions: ['VIEW_ACADEMY_OUTFITS'],
                          Icon: 'Outfit',
                          onClick: () => {
                              navigate('/academies/outfits');
                          },
                      },
                  ],
              },
              {
                  Icon: 'Management',
                  text: t('UserManagement'),
                  pathname: 'management',
                  Employment: true,
                  ...(hasStadiumSelected ? {} : { hidden: true }),
                  items: [
                      {
                          text: t('Roles'),
                          pathname: 'roles',
                          permissions: ['VIEW_STADIUM_ROLES'],
                          onClick: () => {
                              navigate('/management/roles');
                          },
                          Icon: 'Roles',
                      },
                      {
                          text: t('Employees'),
                          pathname: 'employees',
                          permissions: ['VIEW_EMPLOYEES'],
                          onClick: () => {
                              navigate('/management/employees');
                          },
                          Icon: 'User',
                      },
                      {
                          text: t('Bills'),
                          pathname: 'bills',
                          isOwner: true,
                          onClick: () => {
                              navigate('/management/bills');
                          },
                          Icon: 'Bill',
                      },
                  ],
              },
              {
                  Icon: 'SettingsIcon',
                  text: t('Settings'),
                  pathname: 'settings',
                  items: [
                      {
                          text: t('Profile'),
                          pathname: 'profile',
                          onClick: () => {
                              navigate('/settings/profile');
                          },
                      },

                      {
                          text: t('Notifications'),
                          pathname: 'notifications',
                          onClick: () => {
                              navigate('/settings/notifications');
                          },
                      },
                  ],
              },
          ]
        : //------------------------------------------Admin View------------------------------------------

          [
              {
                  Icon: 'Dasboard',
                  text: t('Dashboard'),
                  pathname: '',
                  onClick: () => {
                      navigate('');
                  },
                  adminRoute: true,
              },
              {
                  Icon: 'Dasboard',
                  text: t('Calendar'),
                  pathname: 'calendar',
                  onClick: () => {
                      navigate('/calendar');
                  },
                  adminRoute: true,
              },
              {
                  text: t('Admin'),
                  pathname: 'admin',
                  items: [
                      {
                          text: t('Stadiums'),
                          pathname: 'stadiums',
                          onClick: () => {
                              navigate('/admin/stadiums');
                          },
                      },

                      {
                          text: t('Users'),
                          pathname: 'users',
                          onClick: () => {
                              navigate('/admin/users');
                          },
                      },
                  ],
                  adminRoute: true,
              },
              {
                  Icon: 'Dasboard',
                  text: t('Players'),
                  pathname: 'players',
                  onClick: () => {
                      navigate('/players');
                  },
                  adminRoute: true,
              },
          ];
};

export const Languages = [
    {
        Language: 'English',
        Key: 'en',
    },
    {
        Language: 'French',
        Key: 'fr',
    },
    {
        Language: 'Arabic',
        Key: 'ar',
    },
];
