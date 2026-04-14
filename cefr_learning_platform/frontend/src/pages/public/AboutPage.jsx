import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Target, 
  Award, 
  Globe, 
  BookOpen, 
  TrendingUp, 
  CheckCircle,
  Star,
  ArrowRight,
  Play,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Facebook,
  Instagram,
  Linkedin
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';

const AboutPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('about');

  const stats = [
    { number: '1M+', label: 'Active Learners' },
    { number: '150+', label: 'Countries' },
    { number: '95%', label: 'Success Rate' },
    { number: '4.8', label: 'Average Rating' }
  ];

  const team = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      bio: 'Former English teacher with 15+ years of experience in education technology.',
      avatar: null,
      social: { twitter: '#', linkedin: '#' }
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CTO',
      bio: 'Full-stack developer passionate about creating innovative learning solutions.',
      avatar: null,
      social: { github: '#', linkedin: '#' }
    },
    {
      id: 3,
      name: 'Emma Davis',
      role: 'Head of Curriculum',
      bio: 'CELTA certified instructor with expertise in language acquisition.',
      avatar: null,
      social: { linkedin: '#', twitter: '#' }
    },
    {
      id: 4,
      name: 'Alex Rodriguez',
      role: 'Lead Designer',
      bio: 'UX/UI designer focused on creating intuitive learning experiences.',
      avatar: null,
      social: { dribbble: '#', behance: '#' }
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We believe everyone deserves access to quality English education regardless of their background.'
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Building a global community of learners who support and motivate each other.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality educational content and experience.'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Empowering learners worldwide to achieve their personal and professional goals.'
    }
  ];

  const milestones = [
    { year: '2020', title: 'Founded', description: 'Started with a simple vision to make English learning accessible' },
    { year: '2021', title: '10K Users', description: 'Reached our first major milestone with 10,000 active learners' },
    { year: '2022', title: 'Mobile Launch', description: 'Expanded to mobile platforms to reach more learners globally' },
    { year: '2023', title: 'AI Integration', description: 'Introduced AI-powered personalized learning paths' },
    { year: '2024', title: '1M Users', description: 'Reached 1 million learners worldwide' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <TopNavbar
        user={{
          name: 'Guest User',
          email: 'guest@example.com',
          avatar: null
        }}
        isSidebarOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
        user={{
          name: 'Guest User',
          email: 'guest@example.com',
          avatar: null
        }}
      />

      {/* Main Content */}
      <main className="lg:ml-64 pt-16">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-6">
                About English Master
              </h1>
              <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
                We're on a mission to make English learning accessible, engaging, and effective for millions of learners worldwide.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                  Start Learning Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Our Story
                </Button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="py-16 bg-white dark:bg-gray-800"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Mission & Vision */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="py-16"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  To democratize English education by providing world-class learning experiences that are personalized, engaging, and accessible to everyone, everywhere.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  We believe that language learning should be a journey of discovery, not a chore. That's why we've built a platform that adapts to your learning style, pace, and goals.
                </p>
              </div>
              
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Our Vision
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  To become the world's most trusted and innovative English learning platform, empowering millions to achieve their dreams through language proficiency.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  We envision a world where language barriers no longer limit opportunities, where anyone can learn English effectively and affordably.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="py-16 bg-white dark:bg-gray-800"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Our Values
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                The principles that guide everything we do
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="py-16"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Meet Our Team
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                The passionate people behind English Master
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <Card key={member.id} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Avatar
                      src={member.avatar}
                      fallback={member.name.charAt(0)}
                      size="xl"
                      className="mx-auto mb-4"
                    />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      {member.name}
                    </h3>
                    <Badge variant="primary" className="mb-3">
                      {member.role}
                    </Badge>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {member.bio}
                    </p>
                    <div className="flex justify-center gap-3">
                      {member.social.twitter && (
                        <a href={member.social.twitter} className="text-gray-400 hover:text-primary-600">
                          <Twitter className="w-5 h-5" />
                        </a>
                      )}
                      {member.social.linkedin && (
                        <a href={member.social.linkedin} className="text-gray-400 hover:text-primary-600">
                          <Linkedin className="w-5 h-5" />
                        </a>
                      )}
                      {member.social.github && (
                        <a href={member.social.github} className="text-gray-400 hover:text-primary-600">
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Timeline Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="py-16 bg-white dark:bg-gray-800"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Key milestones in our growth story
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-200 dark:bg-primary-800"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center mb-8 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                  <div className="w-1/2"></div>
                  <div className="w-8 h-8 bg-primary-500 rounded-full border-4 border-white dark:border-gray-900 relative z-10"></div>
                  <div className="w-1/2 px-8">
                    <Card>
                      <CardContent className="p-6">
                        <div className="text-primary-600 dark:text-primary-400 font-bold mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="py-16 bg-gradient-to-br from-primary-500 to-primary-700 text-white"
        >
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Start Your English Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join millions of learners who are already improving their English with English Master.
            </p>
            <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default AboutPage;
