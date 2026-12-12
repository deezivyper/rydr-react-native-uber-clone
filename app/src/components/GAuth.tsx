import { View, Text, Image } from 'react-native'
import CustomButton from './CustomButton'
import { icons } from '@/constants'


const OAuth = () => {
  return (
    <View className='p-5'>
    <View className='flex flex-row justify-center items-center  gap-x-3'>
        <View className='flex-1 h-[1px] bg-general-100' />
      <Text className='text-lg '>Or</Text>
      <View className='flex-1 h-[1px] bg-general-100' />
    </View>
    <CustomButton
        title='Login with Google'
        className='mt-5 w-full shadow-none'
        bgVariant='outline'
        textVariant='primary'
        IconLeft={() => (
          <Image source={icons.google}
          resizeMode='contain'
          className='w-5 h-5 mx-2'
          />
        )}
    />
    </View>
  )
}

export default OAuth