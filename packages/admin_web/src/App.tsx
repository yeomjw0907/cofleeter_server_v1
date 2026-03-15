import { ErrorComponent, ThemedLayout, ThemedSider, useNotificationProvider } from '@refinedev/antd';
import { Authenticated, Refine } from '@refinedev/core';
import { RefineKbar, RefineKbarProvider } from '@refinedev/kbar';
import '@refinedev/antd/dist/reset.css';
import routerProvider, { CatchAllNavigate, NavigateToResource, UnsavedChangesNotifier } from '@refinedev/react-router';
import { App as AntdApp } from 'antd';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router';
import { authProvider } from './authProvider';
import { Header } from './components/header';
import { ColorModeContextProvider } from './contexts/color-mode';
import { dataProvider } from './dataProvider';
import { AdminCreate, AdminEdit, AdminList } from './pages/admin';
import { CIIFuelCreate, CIIFuelEdit, CIIFuelList, CIIFuelShow } from './pages/cii_fuel';
import { FuelCreate, FuelEdit, FuelList, FuelShow } from './pages/fuel';
import { Login } from './pages/login';
import { ShipCreate, ShipEdit, ShipList, ShipShow } from './pages/ship';
import { UpdatePassword } from './pages/updatePassword';
import { UserEdit, UserList, UserShow } from './pages/users';

function App() {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ColorModeContextProvider>
          <AntdApp>
            <Refine
              dataProvider={dataProvider}
              notificationProvider={useNotificationProvider}
              routerProvider={routerProvider}
              authProvider={authProvider}
              resources={[
                {
                  name: 'user',
                  list: '/users',
                  show: '/users/show/:id',
                  edit: '/users/edit/:id',
                  meta: { canDelete: true },
                },
                {
                  name: 'admin',
                  list: '/admins',
                  create: '/admins/create',
                  edit: '/admins/edit/:id',
                  meta: { canDelete: true },
                },
                {
                  name: 'fuel',
                  list: '/fuels',
                  show: '/fuels/show/:id',
                  create: '/fuels/create',
                  edit: '/fuels/edit/:id',
                  meta: { canDelete: true },
                },
                {
                  name: 'cii_fuel',
                  list: '/cii_fuels',
                  show: '/cii_fuels/show/:id',
                  create: '/cii_fuels/create',
                  edit: '/cii_fuels/edit/:id',
                  meta: { canDelete: true },
                },
                {
                  name: 'ship',
                  list: '/ships',
                  show: '/ships/show/:id',
                  create: '/ships/create',
                  edit: '/ships/edit/:id',
                  meta: { canDelete: true },
                },
                {
                  name: 'update-password',
                  list: '/update-password',
                },
              ]}
              options={{ syncWithLocation: true, warnWhenUnsavedChanges: true, title: { text: 'Admin' } }}
            >
              <Routes>
                <Route
                  element={
                    <Authenticated key="authenticated-inner" fallback={<CatchAllNavigate to="/login" />}>
                      <ThemedLayout Header={Header} Sider={(props) => <ThemedSider {...props} fixed />}>
                        <Outlet />
                      </ThemedLayout>
                    </Authenticated>
                  }
                >
                  <Route index element={<NavigateToResource resource="user" />} />
                  <Route index path="/update-password" element={<UpdatePassword />} />
                  <Route path="/users">
                    <Route index element={<UserList />} />
                    <Route path="show/:id" element={<UserShow />} />
                    <Route path="edit/:id" element={<UserEdit />} />
                  </Route>
                  <Route path="/admins">
                    <Route index element={<AdminList />} />
                    <Route path="create" element={<AdminCreate />} />
                    <Route path="edit/:id" element={<AdminEdit />} />
                  </Route>
                  <Route path="/fuels">
                    <Route index element={<FuelList />} />
                    <Route path="show/:id" element={<FuelShow />} />
                    <Route path="create" element={<FuelCreate />} />
                    <Route path="edit/:id" element={<FuelEdit />} />
                  </Route>
                  <Route path="/cii_fuels">
                    <Route index element={<CIIFuelList />} />
                    <Route path="show/:id" element={<CIIFuelShow />} />
                    <Route path="create" element={<CIIFuelCreate />} />
                    <Route path="edit/:id" element={<CIIFuelEdit />} />
                  </Route>
                  <Route path="/ships">
                    <Route index element={<ShipList />} />
                    <Route path="show/:id" element={<ShipShow />} />
                    <Route path="create" element={<ShipCreate />} />
                    <Route path="edit/:id" element={<ShipEdit />} />
                  </Route>
                  <Route path="*" element={<ErrorComponent />} />
                </Route>
                <Route
                  element={
                    <Authenticated key="authenticated-outer" fallback={<Outlet />}>
                      <NavigateToResource />
                    </Authenticated>
                  }
                >
                  <Route path="/login" element={<Login />} />
                </Route>
              </Routes>
              <RefineKbar />
              <UnsavedChangesNotifier />
            </Refine>
          </AntdApp>
        </ColorModeContextProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
