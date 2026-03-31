// Utilitário de permissões baseado no role do usuário

export const ROLES = {
  SUPERUSER: 'superuser',
  ADMIN: 'admin',
  USER: 'user'
};

export const canEdit = (user) => {
  if (!user) return false;
  return user.role === ROLES.SUPERUSER || user.role === ROLES.ADMIN;
};

export const canDelete = (user) => {
  if (!user) return false;
  return user.role === ROLES.SUPERUSER || user.role === ROLES.ADMIN;
};

export const canCreate = (user) => {
  if (!user) return false;
  return user.role === ROLES.SUPERUSER || user.role === ROLES.ADMIN;
};

export const isSuperuser = (user) => {
  if (!user) return false;
  return user.role === ROLES.SUPERUSER;
};

export const isAdmin = (user) => {
  if (!user) return false;
  return user.role === ROLES.ADMIN;
};

export const isNormalUser = (user) => {
  if (!user) return false;
  return user.role === ROLES.USER;
};

export const getRoleLabel = (role) => {
  const labels = {
    superuser: 'Super Usuário',
    admin: 'Administrador',
    user: 'Usuário'
  };
  return labels[role] || role;
};
