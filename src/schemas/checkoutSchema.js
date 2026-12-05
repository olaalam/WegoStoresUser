import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const signupSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  phone: z.string().min(7, 'Phone number is required'),
  whats_app: z.string().optional(),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const addressSchema = z.object({
  city_id: z.string().min(1, 'City is required'),
  zone_id: z.string().min(1, 'Zone is required'),
  address: z.string().min(4, 'Address is required'),
  building_num: z.string().min(1, 'Building number is required'),
  floor: z.string().min(1, 'Floor is required'),
  street: z.string().min(2, 'Street is required'),
  additional_data: z.string().optional(),
  lat: z.coerce.number().default(30.0444),
  lng: z.coerce.number().default(31.2357),
})

export const contactSchema = z.object({
  f_name: z.string().min(1, 'First name is required').max(255),
  l_name: z.string().min(1, 'Last name is required').max(255),
  phone: z.string().min(1, 'Phone number is required').max(50),
  email: z.string().email('Enter a valid email address'),
  title: z.string().min(1, 'Subject is required').max(255),
  message: z.string().min(1, 'Message is required'),
})
