export const getWeatherErrorMessage = (error: Error | null) => {
  if (!error) {
    return "Something went wrong. Please try again.";
  }

  return error.message;
};
