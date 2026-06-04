
'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Upload, 
  File, 
  FileText, 
  Image as ImageIcon, 
  MoreVertical, 
  Folder, 
  Grid, 
  List as ListIcon, 
  Download, 
  Trash2,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNotifications } from '@/context/notification-context';
import { useAuth } from '@/context/auth-context';

const initialFiles = [
  { id: 'f1', name: 'Design_System_v2.fig', type: 'figma', size: '24 MB', owner: 'Elena R.', date: '2h ago' },
  { id: 'f2', name: 'Product_Roadmap_2024.pdf', type: 'pdf', size: '1.2 MB', owner: 'Sarah J.', date: '5h ago' },
  { id: 'f3', name: 'Hero_Banner_Background.png', type: 'image', size: '4.5 MB', owner: 'Elena R.', date: 'Yesterday' },
  { id: 'f4', name: 'Team_Meeting_Notes.docx', type: 'doc', size: '450 KB', owner: 'David S.', date: 'Oct 20' },
];

export default function FilesPage() {
  const [files, setFiles] = useState(initialFiles);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const { addNotification, addActivity } = useNotifications();
  const { user } = useAuth();

  const handleUpload = () => {
    const newFile = {
      id: `f${Date.now()}`,
      name: 'New_Upload_Document.pdf',
      type: 'pdf',
      size: '1.0 MB',
      owner: user?.fullName || 'Me',
      date: 'Just now'
    };
    setFiles([newFile, ...files]);
    addNotification({
      type: 'project',
      title: 'File Uploaded',
      content: `${newFile.name} was successfully added.`
    });
    addActivity({
      user: { name: user?.fullName || 'User', avatar: user?.avatar || '' },
      action: 'uploaded file',
      target: newFile.name
    });
  };

  const deleteFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <ProtectedRoute>
      <div className="flex bg-background h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <TopBar title="File Manager" />
          
          <div className="p-8 space-y-8 overflow-y-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  className="pl-10 h-11" 
                  placeholder="Search files..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="flex items-center bg-muted/50 rounded-lg p-1 mr-2">
                  <Button variant="ghost" size="icon" className={cn("h-8 w-8", view === 'grid' && "bg-background shadow-sm")} onClick={() => setView('grid')}><Grid className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className={cn("h-8 w-8", view === 'list' && "bg-background shadow-sm")} onClick={() => setView('list')}><ListIcon className="h-4 w-4" /></Button>
                </div>
                <Button className="gap-2 h-11 shadow-lg shadow-primary/20" onClick={handleUpload}>
                  <Upload className="h-4 w-4" /> Upload
                </Button>
              </div>
            </div>

            {view === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredFiles.map(file => (
                  <Card key={file.id} className="group border-none shadow-sm hover:shadow-md transition-all cursor-pointer">
                    <CardContent className="p-4 space-y-4">
                      <div className="h-32 rounded-xl bg-muted/50 flex items-center justify-center relative group-hover:bg-primary/5 transition-colors">
                        {file.type === 'image' ? <ImageIcon className="h-12 w-12 text-primary opacity-40" /> :
                         file.type === 'pdf' ? <FileText className="h-12 w-12 text-destructive opacity-40" /> :
                         <File className="h-12 w-12 text-primary opacity-40" />}
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white" onClick={() => deleteFile(file.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-xs line-clamp-1">{file.name}</h4>
                        <p className="text-[10px] text-muted-foreground mt-1 uppercase font-bold tracking-wider">{file.size} • {file.type}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-none shadow-sm">
                <CardContent className="p-0">
                  <div className="divide-y">
                    {filteredFiles.map(file => (
                      <div key={file.id} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors group">
                        <div className="p-2 rounded-lg bg-primary/10">
                          {file.type === 'image' ? <ImageIcon className="h-5 w-5 text-primary" /> : <File className="h-5 w-5 text-primary" />}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm">{file.name}</h4>
                          <p className="text-xs text-muted-foreground">{file.size} • Updated {file.date}</p>
                        </div>
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => deleteFile(file.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
