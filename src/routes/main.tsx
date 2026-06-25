import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import { PermissionParams } from './types';

import { StadiumGuard } from '@/components';
import { useAuth } from '@/hooks';
import ComingSoon from '@/layouts/coming-soon/comingSoon';
import PageNotFound from '@/layouts/page-not-found/pageNotFound';
import Unauthorized from '@/layouts/unauthorized';
import { Attendances } from '@/pages/main/academies/attendances';
import { Coaches } from '@/pages/main/academies/coaches';
import { Groups } from '@/pages/main/academies/groups';
import { Group } from '@/pages/main/academies/groups/group';
import { Edit } from '@/pages/main/academies/groups/group/edit';
import { Invoices } from '@/pages/main/academies/invoices';
import { Invoice } from '@/pages/main/academies/invoices/invoice';
import { Outfits } from '@/pages/main/academies/outfits';
import { Parents } from '@/pages/main/academies/parents';
import { Parent } from '@/pages/main/academies/parents/parent';
import { EditGuardian } from '@/pages/main/academies/parents/parent/edit';
import { Participants } from '@/pages/main/academies/participants';
import { Participant } from '@/pages/main/academies/participants/participant';
import EditParticipant from '@/pages/main/academies/participants/participant/edit';
import AdminStadiums from '@/pages/main/admin/stadiums';
import Stadium from '@/pages/main/admin/stadiums/stadium';
import Users from '@/pages/main/admin/users';
import Booking from '@/pages/main/booking/booking';
import Calendar from '@/pages/main/events/calendar';
import Event from '@/pages/main/events/event';
import EventList from '@/pages/main/events/list';
import Subscription from '@/pages/main/events/subscriptions';
import EventGroup from '@/pages/main/events/subscriptions/EventGroup';
import { Home } from '@/pages/main/home/home';
import Main from '@/pages/main/main';
import StadiumOwner from '@/pages/main/my-stadiums';
import CreateStadium from '@/pages/main/my-stadiums/create';
import { EditStadium } from '@/pages/main/my-stadiums/edit';
import MyStadium from '@/pages/main/my-stadiums/stadium';
import Profile from '@/pages/main/settings/profile';
import Settings from '@/pages/main/settings/settings';
import { CreateTurf } from '@/pages/main/turfs/create';
import { EditTurf } from '@/pages/main/turfs/edit';
import Fields from '@/pages/main/turfs/fields';
import { Bills } from '@/pages/main/user-management/bills';
import { Bill } from '@/pages/main/user-management/bills/bill';
import { Employees } from '@/pages/main/user-management/employees';
import { Employee } from '@/pages/main/user-management/employees/employee';
import { Roles } from '@/pages/main/user-management/roles';

const ValidatePermission = ({
    children,
    RequiredRoles,
    AdminRoute,
}: PermissionParams) => {
    const { User } = useAuth();
    if (AdminRoute && User?.is_admin) return children;
    if (
        !User?.current_stadium_permissions?.data.some(
            (role) =>
                RequiredRoles?.includes(role.stadium_permission_code) &&
                RequiredRoles?.length,
        )
    )
        return <Navigate to="/unauthorized" />;
    return children;
};

export const MainRoutes = () => (
    <Routes>
        <Route path="/" element={<Main />}>
            <Route
                index
                element={
                    <StadiumGuard>
                        <Home />
                    </StadiumGuard>
                }
            />
            <Route
                path="fields"
                element={
                    <StadiumGuard>
                        <Fields />
                    </StadiumGuard>
                }
            />
            <Route
                path="booking"
                element={
                    <StadiumGuard>
                        <Booking />
                    </StadiumGuard>
                }
            />
            <Route path="settings">
                <Route path="profile" element={<Profile />} />
                <Route
                    path="notifications"
                    element={
                        <StadiumGuard>
                            <ComingSoon />
                        </StadiumGuard>
                    }
                />
            </Route>
            <Route path="my-stadiums">
                <Route index element={<StadiumOwner />} />
                <Route path="create" element={<CreateStadium />} />
                <Route path=":id">
                    <Route index element={<MyStadium />} />
                    <Route path="edit" element={<EditStadium />} />
                    <Route path="create-turf" element={<CreateTurf />} />
                    <Route path="edit-turf/:turfId" element={<EditTurf />} />
                </Route>
            </Route>
            <Route
                path="players"
                element={
                    <StadiumGuard>
                        <ValidatePermission AdminRoute>
                            <ComingSoon />
                        </ValidatePermission>
                    </StadiumGuard>
                }
            />
            <Route
                path="admin"
                element={
                    <StadiumGuard>
                        <ValidatePermission AdminRoute>
                            <Outlet />
                        </ValidatePermission>
                    </StadiumGuard>
                }
            >
                <Route
                    path="users"
                    element={
                        <ValidatePermission AdminRoute>
                            <Users />
                        </ValidatePermission>
                    }
                />

                <Route path="stadiums">
                    <Route path=":id" element={<Stadium />} />
                    <Route index element={<AdminStadiums />} />
                </Route>
            </Route>
            <Route path="events">
                <Route path="list">
                    <Route
                        path=":id"
                        element={
                            <StadiumGuard>
                                <Event />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <EventList />
                            </StadiumGuard>
                        }
                    />
                </Route>
                <Route path="subscription">
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Subscription />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        path=":id"
                        element={
                            <StadiumGuard>
                                <EventGroup />
                            </StadiumGuard>
                        }
                    />
                </Route>
                <Route
                    path="calendar"
                    element={
                        <StadiumGuard>
                            <Calendar />
                        </StadiumGuard>
                    }
                />
            </Route>
            <Route
                path="settings"
                element={
                    <StadiumGuard>
                        <Settings />
                    </StadiumGuard>
                }
            />
            <Route path="/academies">
                <Route path="coaches">
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Coaches />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        path=":id"
                        element={
                            <StadiumGuard>
                                <Employee />
                            </StadiumGuard>
                        }
                    />
                </Route>
                <Route path="participants">
                    <Route
                        path=":id"
                        element={
                            <StadiumGuard>
                                <Participant />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Participants />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        path="edit/:id"
                        element={
                            <StadiumGuard>
                                <EditParticipant />
                            </StadiumGuard>
                        }
                    />
                </Route>
                <Route
                    path="parents"
                    element={
                        <StadiumGuard>
                            <ValidatePermission
                                RequiredRoles={[
                                    'CREATE_ACADEMY_GUARDIAN',
                                    'UPDATE_ACADEMY_GUARDIAN',
                                    'VIEW_ACADEMY_GUARDIANS',
                                    'DELETE_ACADEMY_GUARDIAN',
                                ]}
                            >
                                <Outlet />
                            </ValidatePermission>
                        </StadiumGuard>
                    }
                >
                    <Route index element={<Parents />} />
                    <Route path="edit/:id" element={<EditGuardian />} />
                    <Route path=":id" element={<Parent />} />
                </Route>
                <Route path="groups">
                    <Route
                        path=":id"
                        element={
                            <StadiumGuard>
                                <Group />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Groups />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        element={
                            <StadiumGuard>
                                <Edit />
                            </StadiumGuard>
                        }
                        path="edit/:id"
                    />
                </Route>
                <Route path="invoices">
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Invoices />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        path=":id"
                        element={
                            <StadiumGuard>
                                <Invoice />
                            </StadiumGuard>
                        }
                    />
                </Route>
                <Route path="attendances">
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Attendances />
                            </StadiumGuard>
                        }
                    />
                </Route>
                <Route path="outfits">
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Outfits />
                            </StadiumGuard>
                        }
                    />
                </Route>
            </Route>
            <Route path="/management">
                <Route
                    path="roles"
                    element={
                        <StadiumGuard>
                            <Roles />
                        </StadiumGuard>
                    }
                />
                <Route path="employees">
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Employees />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        path=":id"
                        element={
                            <StadiumGuard>
                                <Employee />
                            </StadiumGuard>
                        }
                    />
                </Route>
                <Route path="bills">
                    <Route
                        index
                        element={
                            <StadiumGuard>
                                <Bills />
                            </StadiumGuard>
                        }
                    />
                    <Route
                        path=":id"
                        element={
                            <StadiumGuard>
                                <Bill />
                            </StadiumGuard>
                        }
                    />
                </Route>
            </Route>
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="*" element={<PageNotFound />} />
        </Route>
    </Routes>
);
