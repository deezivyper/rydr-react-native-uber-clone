import { View, Text, TextInputProps, Image, TextInput } from 'react-native'

interface FormInputProps extends TextInputProps{
    label: string;
    error?: string;
    icon: any;
}

const FormInput = ({label,icon, error,...props}:FormInputProps) => {
  return (
    <View className='mt-4'>
      <Text className='text-lg font-JakartaSemiBold mb-3'>{label}</Text>
      <View className={`flex flex-row items-center justify-start relative border-neutral-100 bg-neutral-100 rounded-full
      border neutral-100 focus:border-primary-500
      `}>
        <Image source={icon} resizeMode="contain" className='size-6 ml-4' />
        <TextInput
            {...props}
            
            className='bg-transparent p-4 w-full'
        />
      </View>
              {error && 
        <Text className='text-sm text-red-500 font-JakartaMedium mt-2 ml-1'>
            {error}
        </Text>
        }
    </View>
  )
}

export default FormInput