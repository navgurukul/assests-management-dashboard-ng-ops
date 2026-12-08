'use client';

import React, { useState, useEffect } from 'react';
import { User, Package, Ticket, Building2, Users } from 'lucide-react';
import { UserProfileTab, MyAssetsTab, TicketStatusTab, TicketApprovalTab, CampusInchargeTab, ManagerListTab, CampusLocationTab, AddSchoolTab, ReporteesAssetsTab } from './tabs';
import config from '@/app/config/env.config';
import useFetch from '@/app/hooks/query/useFetch';
import { useAppSelector } from '@/app/store/hooks';
import { selectUserRole } from '@/app/store/slices/appSlice';

const tabs = [
  { id: 'userprofile', label: 'User Profile', icon: User, Component: UserProfileTab },
  { id: 'myassets', label: 'My Assets', icon: Package, Component: MyAssetsTab },
  { id: 'ticketstatus', label: 'My Ticket Status', icon: Ticket, Component: TicketStatusTab },
  { id: 'ticketforapproval', label: 'Ticket for Approval', icon: Ticket, Component: TicketApprovalTab },
  { id: 'campusincharge', label: 'Campus Incharge', icon: Building2, Component: CampusInchargeTab },
  { id: 'campuslocation', label: 'Campus Location', icon: Building2, Component: CampusLocationTab },
  { id: 'addschool', label: 'Add School', icon: Building2, Component: AddSchoolTab },
  { id: 'reporteesassets', label: 'Reportees Assets', icon: Users, Component: ReporteesAssetsTab },
  // { id: 'managerlist', label: 'Manager List', icon: Users, Component: ManagerListTab },
];

export default function UserProfileDetails() {
  const [activeTab, setActiveTab] = useState('userprofile');
  const storeUserRole = useAppSelector(selectUserRole);

  // Fetch user data using React Query
  const { 
    data: userDataResponse, 
  } = useFetch({
    url: config.endpoints.user.me,
    queryKey: ['userMe'],
    enabled: true
  });

  // Extract user data from response or use fallback
  const rawUserData = userDataResponse?.data || userDataResponse || null;
  
  // Transform API response to match component expectations
  const userData = rawUserData ? {
    name: `${rawUserData.firstName || ''} ${rawUserData.lastName || ''}`.trim() || 'User',
    email: rawUserData.email || '',
    phone: rawUserData.phone || '',
    role: rawUserData.role || '',
    department: rawUserData.department || '',
    location: rawUserData.location || '',
    joinDate: rawUserData.createdAt ? new Date(rawUserData.createdAt).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }) : '',
    avatar: null,
  } : {
    name: 'Loading...',
    email: '',
    phone: '',
    role: '',
    department: '',
    location: '',
    joinDate: '',
    avatar: null,
  };

  const currentRole = storeUserRole || userData.role;

  const filteredTabs = tabs.filter(tab => {
    // MANAGER, CAMPUS_MANAGER: only 'userprofile' tab in /userprofile page
    // They access My Assets, Ticket Status, Ticket Approval, Reportees Assets via dedicated sidebar pages
    if ((currentRole === 'MANAGER' || currentRole === 'CAMPUS_MANAGER') && tab.id !== 'userprofile') {
      return false;
    }

    // STUDENT, EMPLOYEE, RESIDENTIAL_TEAM: only 'userprofile' tab
    if ((currentRole === 'STUDENT' || currentRole === 'EMPLOYEE' || currentRole === 'RESIDENTIAL_TEAM') && tab.id !== 'userprofile') {
      return false;
    }

    const adminOnlyTabs = ['campusincharge', 'campuslocation', 'addschool'];

    // Only ADMIN should see these tabs
    if (adminOnlyTabs.includes(tab.id) && currentRole !== 'ADMIN') {
      return false;
    }

    // ticketforapproval & reporteesassets: visible only for ADMIN here
    // (MANAGER / CAMPUS_MANAGER use the sidebar pages instead; other roles cannot approve)
    if ((tab.id === 'ticketforapproval' || tab.id === 'reporteesassets') && currentRole !== 'ADMIN') {
      return false;
    }

    return true;
  });

  const ActiveTabComponent = filteredTabs.find(tab => tab.id === activeTab)?.Component;

  return (
    <>
      <div className="h-full overflow-y-auto bg-background p-4"> 
        {/* Header */}
        <div className="bg-(--surface) rounded-lg shadow-sm p-4 mb-4 border border-(--border)">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="bg-gray-200 rounded-full flex items-center justify-center w-16 h-16">
                <User className="w-8 h-8 text-gray-500" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground mb-1">
                  {userData.name}
                </h1>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-xs font-semibold border border-(--theme-light) bg-(--surface-soft) text-(--theme-main)">
                    {userData.role}
                  </span>
                  <span className="text-xs text-(--muted)">
                    {userData.department}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-(--surface) rounded-lg shadow-sm border border-(--border) mb-4">
          <div className="border-b border-(--border)">
            <div className="flex overflow-x-auto">
              {filteredTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-(--theme-main) text-(--theme-main) bg-(--surface-soft)'
                        : 'border-transparent text-(--muted) hover:text-foreground hover:border-(--border)'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {ActiveTabComponent && (
              <ActiveTabComponent 
                userData={userData}
              />
            )}
          </div>
        </div>
       
    </div>
    </>
  );
}