import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  Calendar,
  AlertCircle, 
  CheckCircle,
  Chrome,
  Facebook,
  Apple,
  Shield
} from 'lucide-react';

import Button from '../../components/ui/Button';
import { Input, FloatingLabelInput } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { register } from '../../store/slices/authSlice';

const SignupPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    agreeToTerms: false,
    ageVerification: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.firstName) newErrors.firstName = 'Ism kiritilishi shart';
      if (!formData.lastName) newErrors.lastName = 'Familiya kiritilishi shart';
      if (!formData.email) {
        newErrors.email = 'Email kiritilishi shart';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email noto\'g\'ri kiritilgan';
      }
      if (!formData.dateOfBirth) {
        newErrors.dateOfBirth = 'Tug\'ilgan sana kiritilishi shart';
      } else {
        const age = new Date().getFullYear() - new Date(formData.dateOfBirth).getFullYear();
        if (age < 13) newErrors.dateOfBirth = 'Siz kamida 13 yoshda bo\'lishingiz kerak';
      }
    }
    
    if (step === 2) {
      if (!formData.password) {
        newErrors.password = 'Parol kiritilishi shart';
      } else if (formData.password.length < 8) {
        newErrors.password = 'Parol kamida 8 ta belgidan iborat bo\'lishi kerak';
      } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
        newErrors.password = 'Parolda katta harf, kichik harf va raqam bo\'lishi kerak';
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Iltimos, parolni tasdiqlang';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Parollar mos kelmadi';
      }
    }
    
    if (step === 3) {
      if (!formData.agreeToTerms) {
        newErrors.agreeToTerms = 'Xizmat shartlariga rozilik berishingiz shart';
      }
      if (!formData.ageVerification) {
        newErrors.ageVerification = 'Siz kamida 13 yoshda ekanligingizni tasdiqlashingiz kerak';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) return;
    
    try {
      // Prepare data for backend API
      const userData = {
        email: formData.email,
        username: formData.email.split('@')[0], // Use email prefix as username
        password: formData.password,
        password_confirm: formData.confirmPassword, // Add this field
        first_name: formData.firstName,
        last_name: formData.lastName,
        date_of_birth: formData.dateOfBirth,
        country: 'Uzbekistan' // You can add country field to form if needed
      };
      
      const result = await dispatch(register(userData)).unwrap();
      
      if (result) {
        setSuccess(true);
        // Navigate to email verification page with email
        setTimeout(() => {
          navigate(`/verify-email?email=${encodeURIComponent(formData.email)}`);
        }, 2000);
      }
    } catch (err) {
      // Handle backend validation errors
      console.log('Backend error:', err); // Debug
      
      if (err.email) {
        const emailError = err.email[0];
        if (emailError.includes('already exists')) {
          setErrors({ email: 'Bu email manzili bilan allaqachon ro\'yxatdan o\'tilgan. Iltimos, boshqa email kiriting.' });
        } else {
          setErrors({ email: emailError });
        }
      } else if (err.password) {
        setErrors({ password: err.password[0] });
      } else if (err.username && err.username[0].includes('already exists')) {
        setErrors({ username: 'Bu username allaqachon band. Boshqa username tanlang.' });
      } else if (err.non_field_errors) {
        setErrors({ general: err.non_field_errors[0] });
      } else {
        setErrors({ general: 'Ro\'yxatdan o\'tirishda xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.' });
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSocialSignup = async (provider) => {
    // TODO: Implement social signup with OAuth
    console.log(`Social signup with ${provider}`);
    // For now, just show loading state
  };

  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, text: '', color: '' };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;
    
    const levels = [
      { text: 'Very Weak', color: 'error' },
      { text: 'Weak', color: 'error' },
      { text: 'Fair', color: 'warning' },
      { text: 'Good', color: 'success' },
      { text: 'Strong', color: 'success' }
    ];
    
    return levels[strength] || levels[0];
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">CEFR</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Create Account
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Start your English learning journey
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= step
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                  }`}
                >
                  {currentStep > step ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && (
                  <div
                    className={`w-full h-1 mx-2 ${
                      currentStep > step ? 'bg-primary-500' : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
            <span>Personal Info</span>
            <span>Security</span>
            <span>Agreement</span>
          </div>
        </div>

        <Card className="shadow-xl">
          <CardContent className="p-8">
            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <span className="text-green-800 dark:text-green-200">
                    Account created successfully! Redirecting...
                  </span>
                </div>
              </div>
            )}

            {/* Error Message */}
            {errors.general && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                  <span className="text-red-800 dark:text-red-200">
                    {errors.general}
                  </span>
                </div>
              </div>
            )}

            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <FloatingLabelInput
                      label="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      icon={<User className="w-5 h-5 text-gray-400" />}
                      error={errors.firstName}
                      required
                    />
                  </div>
                  <div>
                    <FloatingLabelInput
                      label="Last Name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      error={errors.lastName}
                      required
                    />
                  </div>
                </div>

                <FloatingLabelInput
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  icon={<Mail className="w-5 h-5 text-gray-400" />}
                  error={errors.email}
                  required
                />

                <FloatingLabelInput
                  label="Date of Birth"
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  icon={<Calendar className="w-5 h-5 text-gray-400" />}
                  error={errors.dateOfBirth}
                  required
                />

                <Button onClick={handleNext} className="w-full">
                  Continue
                </Button>
              </div>
            )}

            {/* Step 2: Security */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <FloatingLabelInput
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    icon={<Lock className="w-5 h-5 text-gray-400" />}
                    error={errors.password}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {formData.password && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Password Strength
                      </span>
                      <Badge variant={passwordStrength.color} size="sm">
                        {passwordStrength.text}
                      </Badge>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          passwordStrength.color === 'error' ? 'bg-red-500' :
                          passwordStrength.color === 'warning' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="relative">
                  <FloatingLabelInput
                    label="Confirm Password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    icon={<Lock className="w-5 h-5 text-gray-400" />}
                    error={errors.confirmPassword}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={handleBack} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={handleNext} className="flex-1">
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Agreement */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                    <div className="text-sm text-blue-800 dark:text-blue-200">
                      <p className="font-medium mb-1">Your data is secure</p>
                      <p>We use industry-standard encryption to protect your personal information.</p>
                    </div>
                  </div>
                </div>

                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="ageVerification"
                    checked={formData.ageVerification}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 mt-1"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    I confirm that I am at least 13 years old
                  </span>
                </label>
                {errors.ageVerification && (
                  <p className="text-sm text-red-600 dark:text-red-400">{errors.ageVerification}</p>
                )}

                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 mt-1"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    I agree to the{' '}
                    <a href="/terms" className="text-primary-600 hover:text-primary-700 underline">
                      Terms of Service
                    </a>
                    {' '}and{' '}
                    <a href="/privacy" className="text-primary-600 hover:text-primary-700 underline">
                      Privacy Policy
                    </a>
                  </span>
                </label>
                {errors.agreeToTerms && (
                  <p className="text-sm text-red-600 dark:text-red-400">{errors.agreeToTerms}</p>
                )}

                <div className="flex gap-3">
                  <Button variant="outline" onClick={handleBack} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={handleSubmit} disabled={loading} className="flex-1">
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Social Signup */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">
                    Or sign up with
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <Button
                  variant="outline"
                  onClick={() => handleSocialSignup('google')}
                  disabled={loading}
                  className="w-full"
                >
                  <Chrome className="w-5 h-5 mr-2" />
                  Sign up with Google
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => handleSocialSignup('facebook')}
                  disabled={loading}
                  className="w-full"
                >
                  <Facebook className="w-5 h-5 mr-2" />
                  Sign up with Facebook
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sign In Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <a
              href="/login"
              className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
            >
              Sign in
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupPage;
