import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import {motion} from 'motion/react'


const accessKey = import.meta.env.VITE_WEB3FORMS_KEY

const ContactUs = () => {
  const onSubmit = async (event) => {
    event.preventDefault()

    if (!accessKey) {
      toast.error('Web3Forms key is missing. Add VITE_WEB3FORMS_KEY to your .env file.')
      return
    }

    const formData = new FormData(event.target)
    formData.append('access_key', accessKey)
    formData.append('subject', 'New Contact Form Submission')
    formData.append('from_name', 'Agency AI Website')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        toast.success('Thank you for your submission!')
        event.target.reset()
      } else {
        toast.error(data.message || 'Something went wrong')
      }
    } catch (error) {
      toast.error(error.message || 'Submission failed')
    }
  }

  return (
    <motion.div 
    initial= "hidden"
    whileInView= "visible"
    viewport={{ once: true}}
    transition={{staggerChildren: 0.2}}
    
    id='contact-us' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
      <Title
        title='Reach out to us'
        desc='From strategy to execution, we craft digital solutions that move your business forward'
      />

      <motion.form 
      initial={{ opacity: 0, y: 30}}
             whileInView={{ opacity: 1, y: 0}}
                viewport={{ once: true}}
                    transition={{ duration: 0.5, delay: 0.4}}
      
      
      onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>
        <div>
          <p className='mb-2 text-sm font-medium text-slate-900 dark:text-white'>Your name</p>
          <div className='flex items-center gap-3 pl-3 rounded-lg border border-gray-300 bg-slate-100 dark:border-gray-600 dark:bg-slate-100'>
            <img src={assets.person_icon} alt='' />
            <input
              name='name'
              type='text'
              placeholder='Enter your name'
              className='w-full bg-transparent p-3 text-sm text-slate-900 placeholder:text-slate-500 outline-none'
              required
            />
          </div>
        </div>

        <div>
          <p className='mb-2 text-sm font-medium text-slate-900 dark:text-white'>Email id</p>
          <div className='flex items-center gap-3 pl-3 rounded-lg border border-gray-300 bg-slate-100 dark:border-gray-600 dark:bg-slate-100'>
            <img src={assets.email_icon} alt='' />
            <input
              name='email'
              type='email'
              placeholder='Enter your email'
              className='w-full bg-transparent p-3 text-sm text-slate-900 placeholder:text-slate-500 outline-none'
              required
            />
          </div>
        </div>

        <div className='sm:col-span-2'>
          <p className='mb-2 text-sm font-medium text-slate-900 dark:text-white'>Message</p>
          <textarea
            name='message'
            rows={8}
            placeholder='Write your message here'
            className='w-full rounded-lg border border-gray-300 bg-slate-100 p-3 text-sm text-slate-900 placeholder:text-slate-500 outline-none dark:border-gray-600 dark:bg-slate-100'
            required
          />
        </div>

        <button
          type='submit'
          className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all'
        >
          Submit <img src={assets.arrow_icon} alt='' className='w-4' />
        </button>
      </motion.form>
    </motion.div>
  )
}

export default ContactUs