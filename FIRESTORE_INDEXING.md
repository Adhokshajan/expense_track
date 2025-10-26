# Firestore Indexing Guide

## Understanding Firestore Indexes

Firestore requires indexes for certain types of queries to ensure optimal performance. When you use compound queries (queries with multiple fields), Firestore needs to create composite indexes.

## Common Indexing Scenarios

### 1. Single Field Queries (No Index Required)
```javascript
// ✅ No index needed
query(collection(db, 'expenses'), where('userId', '==', currentUser.uid))
```

### 2. Compound Queries (Index Required)
```javascript
// ❌ Requires composite index
query(
  collection(db, 'expenses'),
  where('userId', '==', currentUser.uid),
  orderBy('date', 'desc')
)
```

## Solutions

### Option 1: Remove orderBy from Query (Recommended for Small Datasets)
```javascript
// Query without orderBy
const q = query(
  collection(db, 'expenses'),
  where('userId', '==', currentUser.uid)
);

// Sort client-side
expensesData.sort((a, b) => new Date(b.date) - new Date(a.date));
```

### Option 2: Create Composite Index
If you need server-side sorting for large datasets, create the index:

1. **Automatic Index Creation:**
   - Click the link provided in the error message
   - Firebase will automatically create the required index

2. **Manual Index Creation:**
   - Go to Firebase Console → Firestore → Indexes
   - Click "Create Index"
   - Configure the composite index:
     - Collection: `expenses`
     - Fields: `userId` (Ascending), `date` (Descending)

### Option 3: Restructure Data
Store expenses in user subcollections:
```javascript
// Instead of: /expenses/{expenseId}
// Use: /users/{userId}/expenses/{expenseId}

const q = query(
  collection(db, 'users', currentUser.uid, 'expenses'),
  orderBy('date', 'desc')
);
```

## Index Types

### Single Field Indexes
- Automatically created
- No configuration needed
- Used for simple queries

### Composite Indexes
- Manually created
- Required for compound queries
- Can be created automatically via error links

## Best Practices

### 1. Minimize Index Requirements
```javascript
// ✅ Good: Simple query
query(collection(db, 'expenses'), where('userId', '==', uid))

// ❌ Avoid: Complex compound queries
query(
  collection(db, 'expenses'),
  where('userId', '==', uid),
  where('category', '==', 'Food'),
  orderBy('date', 'desc')
)
```

### 2. Use Client-Side Sorting for Small Datasets
```javascript
// Fetch data without orderBy
const expenses = await getDocs(query(collection(db, 'expenses'), where('userId', '==', uid)));

// Sort client-side
const sortedExpenses = expenses.docs
  .map(doc => ({ id: doc.id, ...doc.data() }))
  .sort((a, b) => new Date(b.date) - new Date(a.date));
```

### 3. Use Subcollections for User-Specific Data
```javascript
// Better structure for user-specific data
const userExpensesRef = collection(db, 'users', userId, 'expenses');
const q = query(userExpensesRef, orderBy('date', 'desc'));
```

## Error Messages and Solutions

### "The query requires an index"
**Solution:** Click the provided link to create the index automatically, or create it manually in Firebase Console.

### "Index creation failed"
**Solution:** 
1. Check if the index already exists
2. Verify field names and types
3. Ensure the collection has data

### "Too many indexes"
**Solution:**
1. Review and remove unused indexes
2. Optimize queries to use fewer indexes
3. Consider data restructuring

## Monitoring Index Usage

1. **Firebase Console → Firestore → Usage**
   - Monitor index usage
   - Check for unused indexes

2. **Firebase Console → Firestore → Indexes**
   - View all indexes
   - Check index status
   - Monitor index build progress

## Performance Considerations

### Index Size
- Larger indexes take more storage
- More fields = larger indexes
- Consider index size vs. query performance

### Query Performance
- Indexes improve query speed
- Client-side sorting is fine for small datasets
- Server-side sorting better for large datasets

### Cost Implications
- Indexes consume storage
- More indexes = higher costs
- Balance performance vs. cost

## Example: Complete Expense Query Implementation

```javascript
// Option 1: Simple query with client-side sorting
const getExpenses = async (userId) => {
  const q = query(collection(db, 'expenses'), where('userId', '==', userId));
  const snapshot = await getDocs(q);
  
  return snapshot.docs
    .map(doc => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Option 2: Using subcollections (no index needed)
const getUserExpenses = async (userId) => {
  const q = query(
    collection(db, 'users', userId, 'expenses'),
    orderBy('date', 'desc')
  );
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
```

## Troubleshooting

### Index Creation Takes Too Long
- Large datasets take time to index
- Monitor progress in Firebase Console
- Consider data partitioning

### Query Still Fails After Index Creation
- Check index status (Building vs. Ready)
- Verify field names match exactly
- Ensure data types are consistent

### Performance Issues
- Review query patterns
- Consider pagination
- Use appropriate indexes
- Monitor usage metrics

## Quick Fixes

### For Development
```javascript
// Use simple queries during development
const q = query(collection(db, 'expenses'), where('userId', '==', uid));
```

### For Production
```javascript
// Create proper indexes for production
// Use the error link to create indexes automatically
```

This approach ensures your app works immediately while providing the option to optimize with proper indexing later.
