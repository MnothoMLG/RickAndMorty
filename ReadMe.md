A little something by Mnotho

To run project:

1. yarn / npm i / npx expo install
2. create a .env file in the project root and include :
   BASE_URL=https://rickandmortyapi.com/api

3. Yarn start, the Metro Bundler will start
4. Make sure you're on expo go (press s to switch)
5. You can either scan the QR code and run on a physical device (Will require installing Expo Go) or select a platform from one of the options provided

Assumptions:
I assumed we're working purely on delivery orders
I assummed deliver fee to be always R2
I hardcoded the address and did not include any functionality to change it since we won't be using it for any acions

NB: This is an Expo Go build, but can be turned into a development build that'll allow use and installation of RN 3rd party libraries and use of eas for app distribution either internally or to stores.
