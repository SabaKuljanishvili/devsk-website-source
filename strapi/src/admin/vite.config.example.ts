export default (config: any) => {
  // Important: always return the modified config
  return {
    ...config,
    resolve: {
      ...(config?.resolve ?? {}),
      alias: {
        ...(config?.resolve?.alias ?? {}),
        '@': '/src',
      },
    },
  };
};
