import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const signupSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  phone: z.string().min(7, 'Phone number is required'),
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
  name: z.string().min(2, 'Your name is required'),
  email: z.string().email('Enter a valid email address'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})
