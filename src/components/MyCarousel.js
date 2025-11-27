import React from 'react';
import { View, Pressable, Image, StyleSheet, Dimensions } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';

const screenWidth = Dimensions.get('window').width;

const MyCarousel = ({
    images = [],
    sliderBoxHeight = 120,
    sliderBoxWidth = screenWidth,
    onImagePress = (index) => console.warn(`Image ${index} pressed`)
}) => {
    return (
        <View style={{ alignItems: 'center' }}>
            <Carousel
                width={sliderBoxWidth}
                height={sliderBoxHeight}
                autoPlay
                loop
                scrollAnimationDuration={1000}
                data={images}
                renderItem={({ item, index }) => (
                    <Pressable onPress={() => onImagePress(index)}>
                        <Image
                            source={{ uri: item }}
                            style={[stylesCar.image, { height: sliderBoxHeight, width: sliderBoxWidth }]}
                        />
                    </Pressable>
                )}
            />
        </View>
    );
};

const stylesCar = StyleSheet.create({
    image: {
        resizeMode: 'stretch',
        borderRadius: 0, // no rounded corner
    },
});

export default MyCarousel;