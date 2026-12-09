import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'
import blogService from '../services/blogs'

test('renders title and author of blog', () => {
  const blog = {
    title: 'Test Title',
    author: 'Test Author',
  }

  const { container } = render(<Blog blog={blog} />)

  const div = container.querySelector('.blog')

  expect(div).toHaveTextContent('Test Title')
  expect(div).toHaveTextContent('Test Author')
}),

test('URL and likes are not shown view button is clicked', async () => {
  const blog = {
    url: 'http://test.com',
    likes: 7,
  }

  expect(screen.queryByText(blog.url)).not.toBeInTheDocument()
  expect(screen.queryByText('likes: 7')).not.toBeInTheDocument()
}),

test('render URL and likes when view button is clicked', async () => {
  const blog = {
    title: 'Test Title',
    author: 'Test Author',
    url: 'http://test.com',
    likes: 7,
    user: {
      name: 'Test Name',
      username: 'testuser'
    }
  }
  const user = userEvent.setup()

  render(
    <Blog blog={blog} user={{ username: 'testuser' }} />
  )

  const button = screen.getByText('view')
  await user.click(button)

  expect(screen.getByText(blog.url)).toBeInTheDocument()
  expect(screen.getByText('likes: 7')).toBeInTheDocument()
}),

test('likes increase correctly when clicked twice', async () => {
  const blog = {
    id: '123',
    title: 'Test Title',
    author: 'Test Author',
    url: 'http://test.com',
    likes: 7,
    user: {
      name: 'Test Name',
      username: 'testuser'
    }
  }
  const mockHandler = vi.spyOn(blogService, 'update')
  const user = userEvent.setup()

  render(
    <Blog blog={blog} handleLike={mockHandler} user={{ username: 'testuser' }} />
  )

  const viewButton = screen.getByText('view')
  await user.click(viewButton)

  const likeButton = screen.getByText('like')
  mockHandler.mockResolvedValue({})
  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler).toHaveBeenCalledTimes(2)
})
