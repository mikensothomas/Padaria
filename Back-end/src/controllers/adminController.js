class isAdminClass {
    static isAdmin = (req, res, next) => {
        if (!req.userAdmin) {
          return res.status(403).json({
            error: "Acesso negado: Apenas administradores podem realizar esta ação",
          });
        }
        next();
      };
}

export { isAdminClass }