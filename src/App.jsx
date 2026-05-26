import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Clock, Check } from 'lucide-react'
import PhoneNumberInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import './App.css'

// Step 1: Landing Page
const LandingStep = ({ onNext }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
    className="min-h-screen flex flex-col justify-between bg-white p-6 md:p-8"
  >
    <div className="flex-1 flex flex-col justify-center items-center text-center">
      {/* Logo Placeholder */}
      <div className="w-16 h-16 bg-blue-500 rounded-lg mb-8 flex items-center justify-center">
        <span className="text-white font-bold text-2xl">PCL</span>
      </div>

      {/* Main Headline */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        The vehicle you want with payments you can afford!
      </h1>

      {/* Subtext */}
      <p className="text-lg md:text-xl text-gray-600 mb-8">
        Get pre-approved with Canada's largest used car showroom.
      </p>

      {/* Time Note */}
      <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-12">
        <Clock size={16} />
        <span>Takes 2 minutes</span>
      </div>
    </div>

    {/* CTA Button */}
    <button
      onClick={onNext}
      className="w-full bg-blue-500 text-white font-semibold py-3 px-4 rounded-full hover:bg-blue-600 transition-colors h-12 min-h-[48px]"
    >
      Let's Get Started
    </button>
  </motion.div>
)

// Step 2: Vehicle Type
const VehicleTypeStep = ({ value, onChange, onNext, onBack, direction }) => {
  const vehicles = [
    { id: 'car', label: 'Car', emoji: '🚗' },
    { id: 'suv', label: 'SUV', emoji: '🚙' },
    { id: 'truck', label: 'Truck', emoji: '🚚' },
    { id: 'van', label: 'Van', emoji: '🚐' },
  ]

  return (
    <StepWrapper
      direction={direction}
      step={2}
      title="Let's find a vehicle in your budget"
      onBack={onBack}
      onNext={onNext}
      isValid={!!value}
    >
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mb-6">
        {vehicles.map((vehicle, idx) => (
          <motion.button
            key={vehicle.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => onChange(vehicle.id)}
            className={`p-6 rounded-3xl border-2 transition-all ${
              value === vehicle.id
                ? 'border-blue-500 bg-white shadow-md'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="flex flex-col items-center">
              <span className="text-4xl mb-2">{vehicle.emoji}</span>
              <span className="text-sm font-medium text-gray-700">
                {vehicle.label}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 3: Credit Score
const CreditScoreStep = ({ value, onChange, onNext, onBack, direction }) => {
  const options = [
    { id: 'over700', label: 'Over 700', letter: 'A' },
    { id: '600-700', label: '600-700', letter: 'B' },
    { id: '500-600', label: '500-600', letter: 'C' },
    { id: 'below500', label: 'Below 500', letter: 'D' },
    { id: 'bankruptcy', label: 'Current Bankruptcy', letter: 'E' },
    { id: 'notsure', label: 'Not Sure', letter: 'F' },
  ]

  return (
    <StepWrapper
      direction={direction}
      step={3}
      title="What's your estimated credit score?"
      onBack={onBack}
      onNext={onNext}
      isValid={!!value}
    >
      <div className="space-y-3 mb-6">
        {options.map((option, idx) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onChange(option.id)}
            className={`w-full p-4 rounded-3xl border-2 text-left flex items-center justify-between transition-all ${
              value === option.id
                ? 'border-blue-500 bg-white'
                : 'border-gray-200 bg-gray-50 hover:border-gray-300'
            }`}
          >
            <span className="font-medium text-gray-700">{option.label}</span>
            {value === option.id && (
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {option.letter}
              </div>
            )}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 4: Monthly Budget
const MonthlyBudgetStep = ({ value, onChange, onNext, onBack, direction }) => {
  const options = [
    { id: 'under300', label: 'Less than $300 per month' },
    { id: '300-399', label: '$300-399 per month' },
    { id: '400-500', label: '$400-$500 per month' },
    { id: 'over500', label: 'Over $500 per month' },
  ]

  return (
    <StepWrapper
      direction={direction}
      step={4}
      title="What's your budget range?"
      onBack={onBack}
      onNext={onNext}
      isValid={!!value}
    >
      <div className="space-y-3 mb-6">
        {options.map((option, idx) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onChange(option.id)}
            className={`w-full p-4 rounded-3xl border-2 text-left font-medium transition-all ${
              value === option.id
                ? 'border-blue-500 bg-white'
                : 'border-gray-200 bg-gray-50 hover:border-gray-300'
            }`}
          >
            {option.label}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 5: Trade-in
const TradeInStep = ({ value, onChange, onNext, onBack, direction }) => {
  const options = [
    { id: 'yes', label: 'Yes' },
    { id: 'no', label: 'No' },
  ]

  return (
    <StepWrapper
      direction={direction}
      step={5}
      title="Are you looking to trade in a vehicle?"
      onBack={onBack}
      onNext={onNext}
      isValid={!!value}
    >
      <div className="space-y-3 mb-6">
        {options.map((option, idx) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onChange(option.id)}
            className={`w-full p-4 rounded-3xl border-2 text-left font-medium transition-all ${
              value === option.id
                ? 'border-blue-500 bg-white'
                : 'border-gray-200 bg-gray-50 hover:border-gray-300'
            }`}
          >
            {option.label}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 6: Employment Status
const EmploymentStatusStep = ({ value, onChange, onNext, onBack, direction }) => {
  const options = [
    { id: 'employed', label: 'Employed' },
    { id: 'self-employed', label: 'Self Employed' },
    { id: 'not-working', label: 'Not Working' },
    { id: 'retired', label: 'Retired' },
  ]

  return (
    <StepWrapper
      direction={direction}
      step={6}
      title="What's your employment status?"
      onBack={onBack}
      onNext={onNext}
      isValid={!!value}
    >
      <div className="space-y-3 mb-6">
        {options.map((option, idx) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onChange(option.id)}
            className={`w-full p-4 rounded-3xl border-2 text-left font-medium transition-all ${
              value === option.id
                ? 'border-blue-500 bg-white'
                : 'border-gray-200 bg-gray-50 hover:border-gray-300'
            }`}
          >
            {option.label}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 7: Monthly Income
const MonthlyIncomeStep = ({ value, onChange, onNext, onBack, direction }) => {
  const isValid = !!value && /^\d+$/.test(value)

  return (
    <StepWrapper
      direction={direction}
      step={7}
      title="What's your total monthly income?"
      subtitle="Before taxes & deductions"
      onBack={onBack}
      onNext={onNext}
      isValid={isValid}
    >
      <div className="mb-6">
        <input
          type="number"
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your answer here..."
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500 placeholder-gray-400"
        />
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 8: Job Details
const JobDetailsStep = ({ value, onChange, onNext, onBack, direction }) => {
  const isValid = !!value && value.length >= 3

  return (
    <StepWrapper
      direction={direction}
      step={8}
      title="What do you do for work?"
      subtitle="Company Name & Job Title"
      onBack={onBack}
      onNext={onNext}
      isValid={isValid}
    >
      <div className="mb-6">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your answer here..."
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500 placeholder-gray-400"
        />
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 9: Housing
const HousingStep = ({ value, onChange, onNext, onBack, direction }) => {
  const options = [
    { id: 'rent', label: 'Rent' },
    { id: 'own', label: 'Own' },
  ]

  return (
    <StepWrapper
      direction={direction}
      step={9}
      title="Do you rent or own your home?"
      onBack={onBack}
      onNext={onNext}
      isValid={!!value}
    >
      <div className="space-y-3 mb-6">
        {options.map((option, idx) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onChange(option.id)}
            className={`w-full p-4 rounded-3xl border-2 text-left font-medium transition-all ${
              value === option.id
                ? 'border-blue-500 bg-white'
                : 'border-gray-200 bg-gray-50 hover:border-gray-300'
            }`}
          >
            {option.label}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 10: Date of Birth
const DateOfBirthStep = ({ value, onChange, onNext, onBack, direction }) => {
  const { month = '', day = '', year = '' } = value

  const isValidDate = () => {
    if (!month || !day || !year) return false
    
    const m = parseInt(month)
    const d = parseInt(day)
    const y = parseInt(year)
    
    if (m < 1 || m > 12 || d < 1 || d > 31 || y < 1900 || y > new Date().getFullYear()) {
      return false
    }
    
    const birthDate = new Date(y, m - 1, d)
    const today = new Date()
    const age = today.getFullYear() - birthDate.getFullYear()
    
    return age >= 18 && birthDate <= today
  }

  const handleChange = (field, val) => {
    onChange({ ...value, [field]: val.slice(0, field === 'year' ? 4 : 2) })
  }

  return (
    <StepWrapper
      direction={direction}
      step={10}
      title="What's your date of birth?"
      onBack={onBack}
      onNext={onNext}
      isValid={isValidDate()}
    >
      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-2">
              MM
            </label>
            <input
              type="number"
              inputMode="numeric"
              min="1"
              max="12"
              value={month}
              onChange={(e) => handleChange('month', e.target.value)}
              placeholder="MM"
              className="w-full px-3 py-3 border-2 border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500 text-center"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-2">
              DD
            </label>
            <input
              type="number"
              inputMode="numeric"
              min="1"
              max="31"
              value={day}
              onChange={(e) => handleChange('day', e.target.value)}
              placeholder="DD"
              className="w-full px-3 py-3 border-2 border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500 text-center"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-2">
              YYYY
            </label>
            <input
              type="number"
              inputMode="numeric"
              value={year}
              onChange={(e) => handleChange('year', e.target.value)}
              placeholder="YYYY"
              className="w-full px-3 py-3 border-2 border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500 text-center"
            />
          </div>
        </div>
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 11: Name
const NameStep = ({ value, onChange, onNext, onBack, direction }) => {
  const isValid = !!value && value.length >= 3

  return (
    <StepWrapper
      direction={direction}
      step={11}
      title="Lastly, what's your name?"
      subtitle="First and last name"
      onBack={onBack}
      onNext={onNext}
      isValid={isValid}
    >
      <div className="mb-6">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your answer here..."
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500 placeholder-gray-400"
        />
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 12: Contact
const ContactStep = ({ value, onChange, onNext, onBack, direction }) => {
  const { phone = '', email = '' } = value

  const isValidEmail = (em) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)
  const isValidPhone = (ph) => /^\+?[1-9]\d{1,14}$/.test(ph?.replace(/\s/g, '') || '')
  const isValid = isValidEmail(email) && isValidPhone(phone)

  return (
    <StepWrapper
      direction={direction}
      step={12}
      title="Get your results!"
      onBack={onBack}
      onNext={onNext}
      isValid={isValid}
    >
      <div className="space-y-4 mb-6">
        <div>
          <label className="text-xs font-semibold text-gray-600 block mb-2">
            Phone Number
          </label>
          <PhoneNumberInput
            defaultCountry="CA"
            value={phone}
            onChange={(val) => onChange({ ...value, phone: val || '' })}
            placeholder="(555) 123-4567"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-600 block mb-2">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => onChange({ ...value, email: e.target.value })}
            placeholder="Type your answer here..."
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500 placeholder-gray-400"
          />
        </div>
      </div>
      <p className="text-xs text-gray-500">
        This is a soft check and won't affect your credit score
      </p>
    </StepWrapper>
  )
}

// Step 13: Success
const SuccessStep = ({ data }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.3 }}
    className="min-h-screen flex flex-col justify-center items-center bg-white p-6 md:p-8 text-center"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
      className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-8"
    >
      <Check size={40} className="text-green-600" />
    </motion.div>

    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
      Success! We've got your Pre-Approval request, we'll be in touch.
    </h2>

    <p className="text-gray-600 text-lg mb-12 max-w-md">
      In the meantime, relax and browse our inventory of 500+ vehicles!
    </p>

    <button className="bg-blue-500 text-white font-semibold py-3 px-8 rounded-full hover:bg-blue-600 transition-colors h-12 min-h-[48px]">
      Browse Inventory
    </button>
  </motion.div>
)

// Wrapper Component for Steps 2-12
const StepWrapper = ({ step, title, subtitle, onBack, onNext, isValid, direction, children }) => (
  <motion.div
    initial={{ opacity: 0, x: direction * 24 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: direction * -24 }}
    transition={{ duration: 0.3 }}
    className="min-h-screen flex flex-col bg-white"
  >
    {/* Header */}
    <div className="border-b border-gray-200">
      <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
        >
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900 text-center flex-1">
          {title}
        </h2>
        <div className="w-10 h-10 flex items-center justify-center text-gray-500 text-sm font-semibold">
          ⋯
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-gray-200">
        <div
          className="h-full bg-blue-500 transition-all duration-300"
          style={{ width: `${(step / 13) * 100}%` }}
        />
      </div>
    </div>

    {/* Content */}
    <div className="flex-1 max-w-2xl mx-auto w-full px-6 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">{title}*</h3>
        {subtitle && (
          <p className="text-gray-600 text-base mb-6">{subtitle}</p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {children}
      </motion.div>
    </div>

    {/* Footer with Buttons */}
    <div className="border-t border-gray-200">
      <div className="max-w-2xl mx-auto w-full px-6 py-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors flex-shrink-0"
        >
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`flex-1 font-semibold py-2 px-4 rounded-full transition-all h-12 min-h-[48px] ${
            isValid
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          OK
        </button>
      </div>
    </div>
  </motion.div>
)

// Main App Component
export default function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [direction, setDirection] = useState(1)

  const [formData, setFormData] = useState({
    vehicleType: '',
    creditScore: '',
    monthlyBudget: '',
    tradeIn: '',
    employmentStatus: '',
    monthlyIncome: '',
    jobDetails: '',
    housing: '',
    dateOfBirth: { month: '', day: '', year: '' },
    name: '',
    contact: { phone: '', email: '' },
  })

  const handleNext = () => {
    setDirection(1)
    if (currentStep === 12) {
      // Submit form
      setIsLoading(true)
      setTimeout(() => {
        const finalData = {
          vehicleType: formData.vehicleType,
          creditScore: formData.creditScore,
          monthlyBudget: formData.monthlyBudget,
          tradeIn: formData.tradeIn,
          employmentStatus: formData.employmentStatus,
          monthlyIncome: formData.monthlyIncome,
          jobDetails: formData.jobDetails,
          housing: formData.housing,
          dateOfBirth: `${formData.dateOfBirth.month}/${formData.dateOfBirth.day}/${formData.dateOfBirth.year}`,
          name: formData.name,
          phone: formData.contact.phone,
          email: formData.contact.email,
          timestamp: new Date().toISOString(),
        }
        console.log('Form Data Submitted:', finalData)
        setIsLoading(false)
        setCurrentStep(13)
      }, 1000)
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setDirection(-1)
      setCurrentStep(currentStep - 1)
    }
  }

  const updateFormData = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }
  const handleSubmit = async () => {
  setIsLoading(true);
  
  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    
    if (data.success) {
      alert('Application submitted successfully!');
    } else {
      alert('Something went wrong. Please try again.');
    }
  } catch (error) {
    console.error('Submit error:', error);
    alert('Network error. Please try again.');
  }
  
  setIsLoading(false);
};

  return (
    <div className="bg-white">
      <AnimatePresence mode="wait">
        {currentStep === 1 && (
          <LandingStep key="step-1" onNext={() => setCurrentStep(2)} />
        )}
        {currentStep === 2 && (
          <VehicleTypeStep
            key="step-2"
            value={formData.vehicleType}
            onChange={(val) => updateFormData('vehicleType', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 3 && (
          <CreditScoreStep
            key="step-3"
            value={formData.creditScore}
            onChange={(val) => updateFormData('creditScore', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 4 && (
          <MonthlyBudgetStep
            key="step-4"
            value={formData.monthlyBudget}
            onChange={(val) => updateFormData('monthlyBudget', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 5 && (
          <TradeInStep
            key="step-5"
            value={formData.tradeIn}
            onChange={(val) => updateFormData('tradeIn', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 6 && (
          <EmploymentStatusStep
            key="step-6"
            value={formData.employmentStatus}
            onChange={(val) => updateFormData('employmentStatus', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 7 && (
          <MonthlyIncomeStep
            key="step-7"
            value={formData.monthlyIncome}
            onChange={(val) => updateFormData('monthlyIncome', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 8 && (
          <JobDetailsStep
            key="step-8"
            value={formData.jobDetails}
            onChange={(val) => updateFormData('jobDetails', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 9 && (
          <HousingStep
            key="step-9"
            value={formData.housing}
            onChange={(val) => updateFormData('housing', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 10 && (
          <DateOfBirthStep
            key="step-10"
            value={formData.dateOfBirth}
            onChange={(val) => updateFormData('dateOfBirth', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 11 && (
          <NameStep
            key="step-11"
            value={formData.name}
            onChange={(val) => updateFormData('name', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 12 && (
          <ContactStep
            key="step-12"
            value={formData.contact}
            onChange={(val) => updateFormData('contact', val)}
            onNext={handleNext}
            onBack={handleBack}
            direction={direction}
          />
        )}
        {currentStep === 13 && (
          <SuccessStep key="step-13" data={formData} />
        )}
      </AnimatePresence>

      {isLoading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
          />
        </div>
      )}
    </div>
  )
}