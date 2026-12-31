class CalendarModel {
  private readonly date: Date

  constructor(date: Date = new Date()) {
    this.date = date
  }

  get calendarDays(): (number | null)[] {
    const lastDateOfMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate()
    const firstWeekdayOfMonth = new Date(this.currentYear, this.currentMonth, 1).getDay()

    const emptyCells: null[] = Array(firstWeekdayOfMonth).fill(null);

    const daysOfMonth: number[] = Array.from({ length: lastDateOfMonth }, (_, index) => {
      return index + 1
      }
    )

    return [...emptyCells, ...daysOfMonth]
  }
  get currentYear(): number {
    return this.date.getFullYear()
  }
  get currentMonth(): number {
    return this.date.getMonth()
  }

  previousMonth(): CalendarModel {
    const previousMonth = new Date(this.currentYear, this.currentMonth - 1, 1)

    return new CalendarModel(previousMonth)
  }

  nextMonth(): CalendarModel {
    const nextMonth = new Date(this.currentYear, this.currentMonth + 1, 1)

    return new CalendarModel(nextMonth)
  }

  previousYear(): CalendarModel {
    const previousYear = new Date(this.currentYear - 1, this.currentMonth, 1)

    return new CalendarModel(previousYear)
  }
  nextYear(): CalendarModel {
    const nextYear = new Date(this.currentYear + 1, this.currentMonth, 1)

    return new CalendarModel(nextYear)
  }
}

export default CalendarModel
