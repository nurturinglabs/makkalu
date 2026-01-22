'use client';

import { User, Settings, Bell, Globe, Moon, Heart, ChevronRight, LogOut } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ProfilePage() {
  const menuItems = [
    { icon: Globe, label: 'ಭಾಷೆ', labelEn: 'Language', value: 'ಕನ್ನಡ' },
    { icon: Bell, label: 'ಅಧಿಸೂಚನೆಗಳು', labelEn: 'Notifications', value: 'ಆನ್' },
    { icon: Moon, label: 'ಡಾರ್ಕ್ ಮೋಡ್', labelEn: 'Dark Mode', value: 'ಆಫ್' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white pb-20">
      {/* Header */}
      <div className="bg-red-700 text-white">
        <div className="container px-5 py-6">
          <h1 className="text-2xl font-bold mb-1">ಪ್ರೊಫೈಲ್</h1>
          <p className="text-red-200">ನಿಮ್ಮ ಖಾತೆ ನಿರ್ವಹಿಸಿ</p>
        </div>
        <div className="h-1 bg-yellow-400" />
      </div>

      <div className="container px-5 py-6">
        {/* User Card */}
        <Card className="border-2 border-yellow-300 rounded-2xl mb-6 overflow-hidden">
          <CardContent className="p-0">
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                  <User className="h-8 w-8 text-red-800" />
                </div>
                <div className="flex-1">
                  <h2 className="font-bold text-xl text-white">ಅತಿಥಿ</h2>
                  <p className="text-red-200 text-sm">Guest User</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-white">
              <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-red-900 rounded-full font-semibold">
                ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Summary */}
        <Card className="border border-gray-100 rounded-2xl mb-6">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-red-600">3</div>
                <div className="text-xs text-gray-500">ಓದಿದ ಕಥೆಗಳು</div>
              </div>
              <div className="border-x border-gray-100">
                <div className="text-2xl font-bold text-green-600">2</div>
                <div className="text-xs text-gray-500">ಕ್ವಿಜ್ ಪೂರ್ಣ</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">5</div>
                <div className="text-xs text-gray-500">ದಿನದ ಸ್ಟ್ರೀಕ್</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 px-1">
            ಸೆಟ್ಟಿಂಗ್‌ಗಳು
          </h2>
          <Card className="border border-gray-100 rounded-2xl overflow-hidden">
            <CardContent className="p-0 divide-y divide-gray-100">
              {menuItems.map((item, index) => (
                <button key={index} className="w-full flex items-center justify-between p-4 hover:bg-yellow-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-gray-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.labelEn}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">{item.value}</span>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* About */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 px-1">
            ಬಗ್ಗೆ
          </h2>
          <Card className="border border-gray-100 rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📚</span>
              </div>
              <h3 className="font-bold text-xl mb-1">
                <span className="text-red-600">ಕನ್ನಡ</span>{' '}
                <span className="text-yellow-600">ಕಥೆಗಳು</span>
              </h3>
              <p className="text-sm text-gray-500 mb-3">Version 1.0.0</p>
              <p className="text-sm text-gray-600 mb-4">
                ಮಕ್ಕಳಿಗಾಗಿ ಕನ್ನಡ ಓದುವಿಕೆ ವೇದಿಕೆ
              </p>
              <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
                Made with <Heart className="h-3 w-3 text-red-500 fill-current" /> in Karnataka
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Help & Support */}
        <Card className="border border-gray-100 rounded-2xl">
          <CardContent className="p-0">
            <button className="w-full flex items-center justify-between p-4 hover:bg-yellow-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Settings className="h-5 w-5 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900">ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ</span>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
