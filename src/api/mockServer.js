
import sampleData from '../data/sampleData'

// بديل بسيط: نجعل client.get/post يقرأ من sampleData إن كانت baseURL /api
// ملاحظة: هذا حل سريع للمحاكاة بدون MSW.
// سنعطي دوال مساعدة للـ pages تستخدم sampleData مباشرة:
export function fetchUserData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          id: 1,
          name: "Demo User",
          email: "demo@example.com",
          goals: [
            { id: 1, type: "Calories", target: 2000, current: 1500 },
            { id: 2, type: "Steps", target: 10000, current: 8200 },
          ],
        },
      })
    }, 800) // تأخير بسيط لمحاكاة الاتصال بالسيرفر
  })
}
export function fetchActivityLog() {
  return new Promise((res) => setTimeout(() => res({ data: sampleData.activityLog }), 700))
}
export function fetchMealLog() {
  return new Promise((res) => setTimeout(() => res({ data: sampleData.mealLog }), 500))
}
export function fetchGoals() {
  return new Promise((res) => setTimeout(() => res({ data: sampleData.goals }), 400))
}
// Export default to keep import above valid (no-op)
export default {}
