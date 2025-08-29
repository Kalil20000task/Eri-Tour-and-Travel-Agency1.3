import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Users, 
  Calendar, 
  Package, 
  MessageSquare, 
  TrendingUp, 
  MapPin,
  DollarSign,
  Clock
} from 'lucide-react';

const statsCards = [
  {
    title: 'Total Bookings',
    value: '156',
    change: '+12%',
    changeType: 'positive' as const,
    icon: Calendar,
    color: 'text-blue-600'
  },
  {
    title: 'Active Packages',
    value: '24',
    change: '+3',
    changeType: 'positive' as const,
    icon: Package,
    color: 'text-green-600'
  },
  {
    title: 'Total Revenue',
    value: '$47,580',
    change: '+18%',
    changeType: 'positive' as const,
    icon: DollarSign,
    color: 'text-purple-600'
  },
  {
    title: 'Pending Inquiries',
    value: '8',
    change: '-2',
    changeType: 'neutral' as const,
    icon: MessageSquare,
    color: 'text-orange-600'
  }
];

const recentBookings = [
  {
    id: '1',
    customer: 'Sarah Johnson',
    package: '3-Day Murchison Falls Safari',
    date: '2024-03-15',
    status: 'confirmed',
    amount: '$1,250'
  },
  {
    id: '2',
    customer: 'Mike Chen',
    package: 'Gorilla Trekking Adventure',
    date: '2024-03-18',
    status: 'pending',
    amount: '$2,100'
  },
  {
    id: '3',
    customer: 'Emma Wilson',
    package: 'Lake Bunyonyi Retreat',
    date: '2024-03-20',
    status: 'confirmed',
    amount: '$850'
  },
  {
    id: '4',
    customer: 'David Brown',
    package: 'Queen Elizabeth Park Safari',
    date: '2024-03-22',
    status: 'pending',
    amount: '$1,450'
  }
];

const recentInquiries = [
  {
    id: '1',
    name: 'Jennifer Davis',
    subject: 'Custom Safari Package',
    date: '2 hours ago',
    status: 'open'
  },
  {
    id: '2',
    name: 'Robert Smith',
    subject: 'Group Booking Discount',
    date: '5 hours ago',
    status: 'open'
  },
  {
    id: '3',
    name: 'Lisa Anderson',
    subject: 'Visa Requirements',
    date: '1 day ago',
    status: 'closed'
  }
];

export const Dashboard: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'open':
        return 'bg-blue-100 text-blue-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your tours.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className={`text-sm ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-gray-600'
                      }`}>
                        {stat.change} from last month
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Recent Bookings</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{booking.customer}</p>
                    <p className="text-sm text-gray-600">{booking.package}</p>
                    <p className="text-xs text-gray-500">{booking.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{booking.amount}</p>
                    <Badge className={getStatusColor(booking.status)}>
                      {booking.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Inquiries */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <span>Recent Inquiries</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInquiries.map((inquiry) => (
                <div key={inquiry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{inquiry.name}</p>
                    <p className="text-sm text-gray-600">{inquiry.subject}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{inquiry.date}</span>
                    </div>
                  </div>
                  <Badge className={getStatusColor(inquiry.status)}>
                    {inquiry.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <Package className="h-8 w-8 text-blue-600 mb-2" />
              <h3 className="font-medium text-gray-900">Add New Package</h3>
              <p className="text-sm text-gray-600">Create a new tour package</p>
            </button>
            
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <MapPin className="h-8 w-8 text-green-600 mb-2" />
              <h3 className="font-medium text-gray-900">Add Destination</h3>
              <p className="text-sm text-gray-600">Add a new destination</p>
            </button>
            
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <Calendar className="h-8 w-8 text-purple-600 mb-2" />
              <h3 className="font-medium text-gray-900">View Bookings</h3>
              <p className="text-sm text-gray-600">Manage all bookings</p>
            </button>
            
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <MessageSquare className="h-8 w-8 text-orange-600 mb-2" />
              <h3 className="font-medium text-gray-900">Check Inquiries</h3>
              <p className="text-sm text-gray-600">Respond to customer inquiries</p>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};