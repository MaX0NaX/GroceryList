using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;

namespace GroceryList.Data.Repositories
{
    public class BaseRepository<TEntity> where TEntity : class
    {
        protected readonly GroceryListDbContext groceryListDbContext;
        protected readonly DbSet<TEntity> dbSet;


        public BaseRepository(GroceryListDbContext groceryListDbContext)
        {
            this.groceryListDbContext = groceryListDbContext;
            dbSet = groceryListDbContext.Set<TEntity>();
        }

        public IList<TEntity> GetAll()
        { 
            return dbSet.ToList();
        }

        public TEntity? FindById(ulong id)
        {
            return dbSet.Find(id);
        }

        public TEntity Add(TEntity entity)
        {
            EntityEntry<TEntity> entityEntry = dbSet.Add(entity);
            groceryListDbContext.SaveChanges();
            return entityEntry.Entity;
        }

        public TEntity Update(TEntity entity)
        {
            EntityEntry<TEntity> entityEntry = dbSet.Update(entity);
            groceryListDbContext.SaveChanges();
            return entityEntry.Entity;
        }

        public void Delete(ulong id)
        {
            TEntity? entity = dbSet.Find(id);

            if (entity == null) 
            return;

            try
            {
                dbSet.Remove(entity);
                groceryListDbContext.SaveChanges();
            }
            catch
            {
                groceryListDbContext.Entry(entity).State = EntityState.Unchanged;
                throw;
            }
        }
    }
    
}
