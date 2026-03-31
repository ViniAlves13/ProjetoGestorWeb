// Middleware para verificar roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Acesso negado. Sua função (${req.user.role}) não tem permissão para esta ação.`
      });
    }
    next();
  };
};

// Verificações específicas
const isSuperuser = (req, res, next) => authorize('superuser')(req, res, next);
const isAdminOrAbove = (req, res, next) => authorize('superuser', 'admin')(req, res, next);
const isAnyUser = (req, res, next) => authorize('superuser', 'admin', 'user')(req, res, next);

module.exports = { authorize, isSuperuser, isAdminOrAbove, isAnyUser };
