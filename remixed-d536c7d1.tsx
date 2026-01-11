import React, { useState, useMemo, useEffect } from 'react';
import { Search, CheckCircle, AlertCircle, HelpCircle, MapPin, FileText, Plus, X, Save, Download, User, LogOut } from 'lucide-react';

const GPMKnowledgeBase = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('questions');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newAnswer, setNewAnswer] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(true);
  const [loginName, setLoginName] = useState('');

  const [newQuestion, setNewQuestion] = useState({
    question: '',
    answer: '',
    gpm: '',
    status: 'no-answer'
  });

  const [questions, setQuestions] = useState([]);
  const [activityLog, setActivityLog] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const questionsData = await window.storage.get('gpm-questions');
        const logData = await window.storage.get('gpm-activity-log');
        
        if (questionsData) {
          setQuestions(JSON.parse(questionsData.value));
        } else {
          const defaultQuestions = [
            { id: 1, question: "Do we have a list of which news orgs go into the Chicopee location?", answer: "Should be here", status: "no-answer", gpm: "GPM 04.05", location: "Chicopee - 200 - Burnett", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 2, question: "Do I need to escalate a mass shooting when the nearest asset is over 20 miles away?", answer: "GPM 04.05 should have this answer and does not.", status: "no-answer", gpm: "GPM 04.05", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 3, question: "How do we remove card access for Hong Kong Server room?", answer: "Under multi access level, remove all of the access. It is the middle column. Click and scroll up until the menu is blank. Do so for all HK rows.", status: "approved", gpm: "", source: "Lmc-transition channel Slack", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 4, question: "What is the policy for letting people into White Oak outside working/delivery hours?", answer: "Site GPM should have answer, does not.", status: "no-answer", gpm: "", location: "White Oak - 11501 - Old Columbia Pike", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 5, question: "Where is Chapter 11 - Axiom Networks in GPM 10.04?", answer: "GPM should have answer, does not.", status: "no-answer", gpm: "GPM 10.04", location: "White Oak - 11501 - Old Columbia Pike", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 6, question: "What is the number for the CKP intercom?", answer: "GPM should have answer, does not.", status: "no-answer", gpm: "", location: "Chicopee - 200 - Burnett", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 7, question: "What do we do when we cannot hear the truck driver through the intercom?", answer: "Security Telephone: 413.598.4276", status: "unconfirmed", gpm: "", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 8, question: "Singapore office card showing active on Axiom but not working - what to do?", answer: "Try resetting the card. Completely remove the access; apply, save, apply; then edit again and add the access back; apply, save, apply; have them test it again. If that does not work, contact Tom to do a download on the readers.", status: "approved", gpm: "", source: "Lmc-transition channel Slack, pinned", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 9, question: "How to not show the Server offline messages in the Events Viewer?", answer: "Click the Filter button next to the column header Message in the Events Viewer. Select Filter Rules. In the first drop-down, select Does not contain. In the second drop-down, type VIRPCSECAPP1. Be aware that slowly your Events Viewer will fall behind. Be sure to scroll up every so often.", status: "approved", gpm: "GPM 01.04", source: "Lmc-transition channel Slack 1-4-25", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 10, question: "Where is Silver Spring?", answer: "Silver Spring refers to the White Oak Print Plant location", status: "approved", gpm: "GPM 01.05", source: "Lmc-transition channel Slack 1-4-25", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 11, question: "During White Oak working hours, do we just let everyone in and announce their company over the intercom?", answer: "", status: "no-answer", gpm: "GPM 02.00", location: "White Oak - 11501 - Old Columbia Pike", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 12, question: "Loop in when needing an email address from NYP employee to make a NEAMP profile", answer: "Janice Lombardo Sydney Kaye", status: "approved", gpm: "", source: "Slack Operations Chat 1-7-26", createdBy: "System", createdAt: new Date().toISOString() },
            { id: 13, question: "In Princeton, if someone makes the wrong turn (usually they say off RTE.1) and cannot get out, which gate Access Point should be opened to let them exit?", answer: "Go on Axiom access point group - Access point name is PRI - RT1 Visitor Gate then grant access", status: "unconfirmed", gpm: "GPM 10.12", location: "Princeton - 4300 - Route 1", createdBy: "System", createdAt: new Date().toISOString() },
          ];
          setQuestions(defaultQuestions);
          await window.storage.set('gpm-questions', JSON.stringify(defaultQuestions));
        }

        if (logData) {
          setActivityLog(JSON.parse(logData.value));
        }
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (questions.length > 0) {
      window.storage.set('gpm-questions', JSON.stringify(questions)).catch(console.error);
    }
  }, [questions]);

  useEffect(() => {
    if (activityLog.length > 0) {
      window.storage.set('gpm-activity-log', JSON.stringify(activityLog)).catch(console.error);
    }
  }, [activityLog]);

  const gpms = [
    { number: "GPM 00.01", title: "What are GPMs?", status: "active" },
    { number: "GPM 00.02", title: "Creating a GPM", status: "active" },
    { number: "GPM 01.01", title: "News Corp Global Security Structure", status: "active" },
    { number: "GPM 01.02", title: "Duties", status: "active" },
    { number: "GPM 01.03", title: "Onboarding & Offboarding Employees", status: "active" },
    { number: "GPM 01.04", title: "Time Off Request", status: "active" },
    { number: "GPM 01.05", title: "Timesheets", status: "active" },
    { number: "GPM 01.06", title: "Setting Up TV Wall", status: "active" },
    { number: "GPM 02.00", title: "Daily Tasks", status: "active" },
    { number: "GPM 02.01", title: "High Risk Check-in Procedure", status: "active" },
    { number: "GPM 02.02.1", title: "Creating a Check-in Sheet (CIS)", status: "active" },
    { number: "GPM 02.02.2", title: "Conducting a High-Risk Check-in", status: "active" },
    { number: "GPM 02.02.3", title: "Closing a Check-in Sheet (CIS)", status: "active" },
    { number: "GPM 02.02", title: "First Light Report", status: "active" },
    { number: "GPM 02.03", title: "Daily Ukraine Report", status: "active" },
    { number: "GPM 02.04", title: "Daily Israel Report", status: "active" },
    { number: "GPM 02.05", title: "Weekly Ukraine Report", status: "active" },
    { number: "GPM 02.06", title: "Weekly Israel Report", status: "active" },
    { number: "GPM 02.07", title: "Monthly Metrics Report", status: "empty" },
    { number: "GPM 02.08", title: "Travel Security Brief / Travel Card", status: "active" },
    { number: "GPM 02.09", title: "Digital Risk Incident", status: "active" },
    { number: "GPM 02.10", title: "MENA Report", status: "active" },
    { number: "GPM 02.11", title: "Inactive on Vismo", status: "active" },
    { number: "GPM 02.12", title: "Weekly High-Risk Activity Report", status: "active" },
    { number: "GPM 02.13", title: "Risk Activity Russia-Belarus", status: "active" },
    { number: "GPM 02.14", title: "Security & Safety Alert", status: "active" },
    { number: "GPM 02.15", title: "GSOC Election Brief", status: "empty" },
    { number: "GPM 02.16", title: "Desplazamientos / RWO's", status: "active" },
    { number: "GPM 02.17", title: "Setting Up Traveler on Vismo", status: "active" },
    { number: "GPM 02.18", title: "Creating New Geo-Fences", status: "active" },
    { number: "GPM 02.19", title: "Briefing Log", status: "active" },
    { number: "GPM 02.20", title: "Logging Phone Calls", status: "active" },
    { number: "GPM 02.21", title: "Conducting Intel Assessments and Estimates", status: "active" },
    { number: "GPM 02.22", title: "Conducting Vismo Checks (NC Personnel Sheet)", status: "active" },
    { number: "GPM 02.23", title: "Updating Wall Info Sheets", status: "active" },
    { number: "GPM 02.24", title: "Monthly Metrics Worksheet User Guide", status: "active" },
    { number: "GPM 02.27", title: "Daily Global High-Risk Travel Report", status: "active" },
    { number: "GPM 03.01", title: "Factal", status: "active" },
    { number: "GPM 03.02", title: "MAX Intel", status: "active" },
    { number: "GPM 03.03", title: "Dataminr", status: "active" },
    { number: "GPM 03.04", title: "ScribbleMaps", status: "active" },
    { number: "GPM 03.05", title: "D3 vSOC", status: "active" },
    { number: "GPM 03.06", title: "Crisis24", status: "empty" },
    { number: "GPM 03.07", title: "Vismo", status: "empty" },
    { number: "GPM 03.08", title: "Travel Tracker / International SOS", status: "empty" },
    { number: "GPM 03.09", title: "Riskmantics", status: "empty" },
    { number: "GPM 03.10", title: "Okta", status: "empty" },
    { number: "GPM 03.11", title: "Everbridge", status: "empty" },
    { number: "GPM 03.12", title: "Google Earth", status: "empty" },
    { number: "GPM 04.00", title: "Emergency Response Call Tree", status: "active" },
    { number: "GPM 04.01", title: "Arrest, Detention & Release of Employees", status: "active" },
    { number: "GPM 04.02", title: "Injured Employees / Accidents", status: "active" },
    { number: "GPM 04.03", title: "Employee Death while on Task", status: "empty" },
    { number: "GPM 04.04", title: "Natural Disaster", status: "empty" },
    { number: "GPM 04.05", title: "Active Shooter at Location / Offsite", status: "empty" },
    { number: "GPM 04.06", title: "Victim of Crime", status: "empty" },
    { number: "GPM 04.07", title: "Active Threats / Harassment", status: "empty" },
    { number: "GPM 04.08", title: "Kidnap and Ransom", status: "empty" },
    { number: "GPM 04.09", title: "Evacuations", status: "empty" },
    { number: "GPM 04.10", title: "Public Health Emergency", status: "empty" },
    { number: "GPM 04.11", title: "Body Removal Process", status: "empty" },
    { number: "GPM 04.12", title: "Welfare Checks", status: "empty" },
    { number: "GPM 04.13", title: "Outbreak of Regional Conflict", status: "empty" },
    { number: "GPM 04.14", title: "Missing Employee", status: "active" },
    { number: "GPM 04.15", title: "Lost or Stolen Device", status: "active" },
    { number: "GPM 05.01", title: "Digital Threats & Harassment", status: "active" },
    { number: "GPM 05.02", title: "Missing Device Questionnaire", status: "active" },
    { number: "GPM 05.03", title: "Cyber Breach + Leaks Reporting", status: "active" },
    { number: "GPM 05.04", title: "Social Media Issues", status: "empty" },
    { number: "GPM 05.05", title: "Blocking Users from Facebook", status: "active" },
    { number: "GPM 06.01", title: "Investigations + Intel", status: "empty" },
    { number: "GPM 06.02", title: "Printer Operation", status: "active" },
    { number: "GPM 06.03", title: "Answering Phone Calls", status: "active" },
    { number: "GPM 07.01", title: "GSOC Systems", status: "empty" },
    { number: "GPM 08.01", title: "Mass Communication Status Reports", status: "active" },
    { number: "GPM 09.01", title: "Troubleshooting Vismo", status: "active" },
    { number: "GPM 10.01", title: "Alarms (USA Central)", status: "active" },
    { number: "GPM 10.02", title: "Badging Troubleshooting", status: "active" },
    { number: "GPM 10.03", title: "Audits & Investigations", status: "active" },
    { number: "GPM 10.04", title: "Access Control Monitoring", status: "active" },
    { number: "GPM 10.05", title: "Visitor Procedure", status: "active" },
    { number: "GPM 10.06", title: "CCTV Procedures", status: "active" },
    { number: "GPM 10.07", title: "Trend Analysis & Social Media Monitoring", status: "active" },
    { number: "GPM 10.08", title: "Event Assessment Requests", status: "active" },
    { number: "GPM 10.09", title: "Dow Jones Alerting Thresholds", status: "active" },
    { number: "GPM 10.10", title: "Assembling an IMT", status: "active" },
    { number: "GPM 10.11", title: "Setting Up Axiom", status: "active" },
    { number: "GPM 10.12", title: "Access Points (Gates/Readers)", status: "active" },
    { number: "GPM 10.13", title: "Cardholders", status: "active" },
    { number: "GPM 10.14", title: "Axiom Reports", status: "active" },
    { number: "GPM 10.15", title: "Axiom Networks", status: "active" },
  ];

  const sites = [
    { city: "Amsterdam", address: "36 - Zuidplein" },
    { city: "Bangkok", address: "540 - Ploenchit" },
    { city: "Barcelona", address: "123 - Avenida Diagonal" },
    { city: "Beijing", address: "1 - Dongzhimen" },
    { city: "Berlin", address: "40 - Schiffbauerdamm" },
    { city: "Bogota", address: "67 - Calle" },
    { city: "Boston", address: "53 - State" },
    { city: "Brussels", address: "60 - Cortenbergh" },
    { city: "Bucharest", address: "15-17 - Boulevard Ion Mihalache" },
    { city: "Chicago", address: "227 - West Monroe" },
    { city: "Chicopee", address: "200 - Burnett" },
    { city: "Copenhagen", address: "2 - Borgergade" },
    { city: "Detroit", address: "500 - Woodware" },
    { city: "Dubai", address: "6 - Al Falak" },
    { city: "Dusseldorf", address: "22 - Breite Strasse" },
    { city: "Frankfurt", address: "35-47 - Friedrich" },
    { city: "Gaithersburg", address: "9841 - Washingtonian" },
    { city: "Gdansk", address: "13A - Zwyciestwa" },
    { city: "Glasgow", address: "120 - Bothwell" },
    { city: "Hong Kong", address: "18 - Harbour" },
    { city: "Houston", address: "750 - Town and Country" },
    { city: "Houston", address: "1200 - Smith" },
    { city: "Istanbul", address: "79/1 - Workinton" },
    { city: "Johannesburg", address: "35 - Fricker" },
    { city: "Kuala Lumpur", address: "1 - Lehob" },
    { city: "Kyiv", address: "14 - Yaroslaviv" },
    { city: "LaGrange", address: "1202 - Orchard" },
    { city: "Lawrenceville", address: "1009 - Lenox Drive" },
    { city: "London", address: "1 - Bridge" },
    { city: "London", address: "77 - Marsh Wall" },
    { city: "Los Angeles", address: "5900 - Wilshire" },
    { city: "Madrid", address: "5 - Calle del Pinar" },
    { city: "Mexico", address: "96 - Tennyson" },
    { city: "Milan", address: "1 - Corsa Italia" },
    { city: "Minneapolis", address: "111 - Washington" },
    { city: "Mumbai", address: "G Block BKC - Bandra" },
    { city: "New Delhi", address: "Sansad Marg - DFLCentre" },
    { city: "New York", address: "City - 1211" },
    { city: "Odense", address: "8 - Blangstedgårdsvej" },
    { city: "Oxford", address: "5 - Alfred" },
    { city: "Paris", address: "10 - Haussman" },
    { city: "Penang", address: "Jalan Kelawei - Hunza" },
    { city: "Princeton", address: "4300 - Route 1" },
    { city: "Rome", address: "132 - Via del Tritone" },
    { city: "San Francisco", address: "1 - Post Street" },
    { city: "Sao Paulo", address: "2064 - Paulista" },
    { city: "Secaucus", address: "Secaucus" },
    { city: "Seoul", address: "50 - Jong-ro" },
    { city: "Shanghai", address: "288 - Shaanxi" },
    { city: "Singapore", address: "138 - Market" },
    { city: "Sofia", address: "120 - Cherni Vrah" },
    { city: "Stockholm", address: "29 - Malmskillnadsgatan" },
    { city: "Sydney", address: "2 - Holt" },
    { city: "Taipei", address: "101 Nanjing" },
    { city: "Tel Aviv", address: "45 - Rothschild" },
    { city: "Tokyo", address: "1-5-1 - Otemachi" },
    { city: "Toronto", address: "22 - Adelaide" },
    { city: "Utrecht", address: "101 - Daalseplein" },
    { city: "Washington", address: "1025 - Connecticut" },
    { city: "White Oak", address: "11501 - Old Columbia Pike" },
  ];

  const logActivity = (action, details) => {
    const entry = {
      timestamp: new Date().toISOString(),
      user: currentUser,
      action,
      details
    };
    setActivityLog(prev => [entry, ...prev].slice(0, 100));
  };

  const handleLogin = () => {
    if (loginName.trim()) {
      setCurrentUser(loginName.trim());
      setShowLoginModal(false);
      logActivity('login', 'User logged in');
    }
  };

  const handleLogout = () => {
    logActivity('logout', 'User logged out');
    setCurrentUser(null);
    setShowLoginModal(true);
  };

  const handleAddQuestion = () => {
    if (newQuestion.question.trim()) {
      const question = {
        ...newQuestion,
        id: Date.now(),
        createdBy: currentUser,
        createdAt: new Date().toISOString()
      };
      setQuestions([...questions, question]);
      logActivity('add_question', `Added: ${newQuestion.question}`);
      setNewQuestion({ question: '', answer: '', gpm: '', status: 'no-answer' });
      setShowAddModal(false);
    }
  };

  const handleUpdateAnswer = (id) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        logActivity('update_answer', `Updated Q${id}: ${q.question.substring(0, 50)}...`);
        return { 
          ...q, 
          answer: newAnswer, 
          status: 'unconfirmed',
          lastModifiedBy: currentUser,
          lastModifiedAt: new Date().toISOString()
        };
      }
      return q;
    }));
    setEditingId(null);
    setNewAnswer('');
  };

  const handleMarkResolved = (id) => {
    const question = questions.find(q => q.id === id);
    setQuestions(questions.map(q => {
      if (q.id === id) {
        logActivity('mark_approved', `Approved Q${id}: ${q.question.substring(0, 50)}...`);
        return { 
          ...q, 
          status: 'approved',
          approvedBy: currentUser,
          approvedAt: new Date().toISOString()
        };
      }
      return q;
    }));
  };

  const handleDeleteQuestion = (id) => {
    const question = questions.find(q => q.id === id);
    if (confirm(`Delete question: "${question.question}"?`)) {
      setQuestions(questions.filter(q => q.id !== id));
      logActivity('delete_question', `Deleted Q${id}: ${question.question.substring(0, 50)}...`);
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Question', 'Answer', 'Status', 'GPM', 'Source', 'Created By', 'Created At', 'Last Modified By', 'Last Modified At'];
    const rows = questions.map(q => [
      q.id,
      q.question,
      q.answer || '',
      q.status,
      q.gpm || '',
      q.source || '',
      q.createdBy || '',
      q.createdAt || '',
      q.lastModifiedBy || '',
      q.lastModifiedAt || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gpm-questions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    
    logActivity('export_csv', `Exported ${questions.length} questions to CSV`);
  };

  const exportActivityLog = () => {
    const headers = ['Timestamp', 'User', 'Action', 'Details'];
    const rows = activityLog.map(log => [
      new Date(log.timestamp).toLocaleString(),
      log.user,
      log.action,
      log.details
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gpm-activity-log-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (q.answer || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (q.gpm || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = selectedStatus === 'all' || q.status === selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }, [questions, searchTerm, selectedStatus]);

  const filteredGPMs = useMemo(() => {
    return gpms.filter(g => 
      g.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const filteredSites = useMemo(() => {
    return sites.filter(s => 
      s.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const statusCounts = {
    all: questions.length,
    'no-answer': questions.filter(q => q.status === 'no-answer').length,
    'unconfirmed': questions.filter(q => q.status === 'unconfirmed').length,
    'approved': questions.filter(q => q.status === 'approved').length,
  };

  const getStatusBadge = (status) => {
    const badges = {
      'no-answer': <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-700 flex items-center gap-1"><AlertCircle className="w-3 h-3" />No Answer</span>,
      'unconfirmed': <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700 flex items-center gap-1"><HelpCircle className="w-3 h-3" />Unconfirmed</span>,
      'approved': <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 flex items-center gap-1"><CheckCircle className="w-3 h-3" />Approved</span>,
      'empty': <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">Empty</span>,
    };
    return badges[status] || null;
  };

  if (showLoginModal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-800">GPM Knowledge Base</h2>
          </div>
          <p className="text-slate-600 mb-6">Enter your name to continue</p>
          <input
            type="text"
            placeholder="Your name"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            value={loginName}
            onChange={(e) => setLoginName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
          />
          <button
            onClick={handleLogin}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">GPM Knowledge Base</h1>
            <p className="text-slate-600">Global Security Operations Center - Q&A Tracker & Documentation</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow">
              <User className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-slate-800">{currentUser}</span>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
            <div className="text-2xl font-bold text-slate-800">{statusCounts['no-answer']}</div>
            <div className="text-sm text-slate-600">No Answer</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
            <div className="text-2xl font-bold text-slate-800">{statusCounts['unconfirmed']}</div>
            <div className="text-sm text-slate-600">Unconfirmed</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
            <div className="text-2xl font-bold text-slate-800">{statusCounts['approved']}</div>
            <div className="text-sm text-slate-600">Approved</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
            <div className="text-2xl font-bold text-slate-800">{questions.length}</div>
            <div className="text-sm text-slate-600">Total Questions</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow mb-6 p-4 flex items-center justify-between">
          <div className="relative flex-1 mr-4">
            <Search className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search questions, GPMs, or locations..."
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              Add Question
            </button>
            <button
              onClick={exportToCSV}
              className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 whitespace-nowrap"
            >
              <Download className="w-5 h-5" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('questions')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'questions' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Q&A Tracker ({questions.length})
            </button>
            <button
              onClick={() => setActiveTab('gpms')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'gpms' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              GPM Directory ({gpms.length})
            </button>
            <button
              onClick={() => setActiveTab('sites')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'sites' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Site Locations ({sites.length})
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'activity' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Activity Log ({activityLog.length})
            </button>
          </div>

          {activeTab === 'questions' && (
            <div className="p-6">
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setSelectedStatus('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  All ({statusCounts.all})
                </button>
                <button
                  onClick={() => setSelectedStatus('no-answer')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedStatus === 'no-answer' ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  No Answer ({statusCounts['no-answer']})
                </button>
                <button
                  onClick={() => setSelectedStatus('unconfirmed')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedStatus === 'unconfirmed' ? 'bg-yellow-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  Unconfirmed ({statusCounts['unconfirmed']})
                </button>
                <button
                  onClick={() => setSelectedStatus('approved')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedStatus === 'approved' ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  Approved ({statusCounts['approved']})
                </button>
              </div>

              <div className="space-y-4">
                {filteredQuestions.map((q) => (
                  <div key={q.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-slate-800 flex-1">{q.question}</h3>
                      {getStatusBadge(q.status)}
                    </div>
                    
                    {editingId === q.id ? (
                      <div className="mt-3">
                        <textarea
                          className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                          rows="3"
                          value={newAnswer}
                          onChange={(e) => setNewAnswer(e.target.value)}
                          placeholder="Enter answer..."
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUpdateAnswer(q.id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                          >
                            <Save className="w-4 h-4" />
                            Save
                          </button>
                          <button
                            onClick={() => {
                              setEditingId(null);
                              setNewAnswer('');
                            }}
                            className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 flex items-center gap-2"
                          >
                            <X className="w-4 h-4" />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        {q.answer && (
                          <p className="text-slate-600 mt-2 bg-slate-50 p-3 rounded">{q.answer}</p>
                        )}
                        {q.gpm && (
                          <div className="text-sm text-blue-600 mt-2 flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            Related: {q.gpm}
                          </div>
                        )}
                        {q.source && (
                          <div className="text-xs text-slate-500 mt-1">Source: {q.source}</div>
                        )}
                        <div className="text-xs text-slate-400 mt-2">
                          Created by {q.createdBy} {q.createdAt && `on ${new Date(q.createdAt).toLocaleDateString()}`}
                          {q.lastModifiedBy && ` • Modified by ${q.lastModifiedBy}`}
                        </div>
                        <div className="flex gap-2 mt-3">
                          <button
                            onClick={() => {
                              setEditingId(q.id);
                              setNewAnswer(q.answer || '');
                            }}
                            className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                          >
                            Edit Answer
                          </button>
                          {q.status !== 'approved' && (
                            <button
                              onClick={() => handleMarkResolved(q.id)}
                              className="text-sm px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200"
                            >
                              Mark as Approved
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteQuestion(q.id)}
                            className="text-sm px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gpms' && (
            <div className="p-6">
              <div className="grid gap-3">
                {filteredGPMs.map((gpm) => (
                  <div key={gpm.number} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-mono text-blue-600 font-semibold">{gpm.number}</div>
                        <div className="text-slate-800">{gpm.title}</div>
                      </div>
                      {getStatusBadge(gpm.status)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sites' && (
            <div className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSites.map((site) => (
                  <div key={site.city} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                      <div>
                        <div className="font-semibold text-slate-800">{site.city}</div>
                        <div className="text-sm text-slate-600">{site.address}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="p-6">
              <div className="mb-4">
                <button
                  onClick={exportActivityLog}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export Activity Log
                </button>
              </div>
              <div className="space-y-2">
                {activityLog.map((log, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-lg p-3 bg-slate-50">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-800">{log.user}</span>
                      <span className="text-xs text-slate-500">{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                    <div className="text-sm text-slate-600">
                      <span className="font-semibold">{log.action.replace(/_/g, ' ')}</span> - {log.details}
                    </div>
                  </div>
                ))}
                {activityLog.length === 0 && (
                  <div className="text-center text-slate-500 py-8">No activity logged yet</div>
                )}
              </div>
            </div>
          )}
        </div>

        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Add New Question</h2>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Question *</label>
                  <textarea
                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="3"
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                    placeholder="Enter your question..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Answer (optional)</label>
                  <textarea
                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="3"
                    value={newQuestion.answer}
                    onChange={(e) => setNewQuestion({...newQuestion, answer: e.target.value})}
                    placeholder="Enter answer if known..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Related GPM (optional)</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={newQuestion.gpm}
                    onChange={(e) => setNewQuestion({...newQuestion, gpm: e.target.value})}
                    placeholder="e.g., GPM 04.05"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Initial Status</label>
                  <select
                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={newQuestion.status}
                    onChange={(e) => setNewQuestion({...newQuestion, status: e.target.value})}
                  >
                    <option value="no-answer">No Answer</option>
                    <option value="unconfirmed">Unconfirmed</option>
                    <option value="approved">Approved</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <button
                  onClick={handleAddQuestion}
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Add Question
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GPMKnowledgeBase;