export default () => ({
  port: parseInt(process.env.PORT ?? 'no env', 10) || 3000,
  databaseUri: process.env.DATABASE_URI ?? 'NO DB PROVIDED',
  jwt: {
    secret: process.env.JWT_SECRET ?? 'my-secret',
    signOptions: {
      expiresIn: '1d',
    },
    global: true,
  },
});
