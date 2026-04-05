import prisma from "../../config/database";

export const getSummary = async () => {
  const currentDate = new Date();
  
  // 1. Total income, Total expenses, Net balance
  const totals = await prisma.record.groupBy({
    by: ['type'],
    _sum: {
      amount: true,
    },
  });

  const totalIncome = totals.find(t => t.type === 'INCOME')?._sum.amount || 0;
  const totalExpenses = totals.find(t => t.type === 'EXPENSE')?._sum.amount || 0;
  const netBalance = totalIncome - totalExpenses;

  // 2. Category wise totals
  const categoryTotalsRaw = await prisma.record.groupBy({
    by: ['category', 'type'],
    _sum: {
      amount: true,
    },
  });

  const categoryTotals = categoryTotalsRaw.map(item => ({
    category: item.category,
    type: item.type,
    total: item._sum.amount || 0,
  }));

  // 3. Recent activity (last 10 records)
  const recentActivity = await prisma.record.findMany({
    take: 10,
    orderBy: {
      date: 'desc',
    },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
        }
      }
    }
  });

  // 4. Monthly trends (last 6 months income vs expense)
  // Since SQLite doesn't have robust date grouping built in for Prisma like Postgres,
  // we will fetch the last 6 months of data and group it in memory.
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0, 0, 0, 0);

  const trendRecords = await prisma.record.findMany({
    where: {
      date: {
        gte: sixMonthsAgo,
      }
    },
    select: {
      amount: true,
      type: true,
      date: true,
    }
  });

  const trendsMap: Record<string, { income: number, expense: number }> = {};
  
  trendRecords.forEach(record => {
    // Format as YYYY-MM
    const monthKey = `${record.date.getFullYear()}-${String(record.date.getMonth() + 1).padStart(2, '0')}`;
    
    if (!trendsMap[monthKey]) {
      trendsMap[monthKey] = { income: 0, expense: 0 };
    }
    
    if (record.type === 'INCOME') {
      trendsMap[monthKey].income += record.amount;
    } else {
      trendsMap[monthKey].expense += record.amount;
    }
  });

  return {
    overview: {
      totalIncome,
      totalExpenses,
      netBalance,
    },
    categoryTotals,
    recentActivity,
    trends: trendsMap,
  };
};
